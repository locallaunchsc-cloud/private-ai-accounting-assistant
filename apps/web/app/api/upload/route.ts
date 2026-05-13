import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/db';
import { chunkText } from '@/lib/chunk';
import { getLLMProvider } from '@/lib/llm';
import { upsertChunks } from '@/lib/qdrant';
import { audit } from '@/lib/audit';
import { triggerUploadWebhook } from '@/lib/n8n';

async function extractText(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());

  if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.csv')) {
    return buffer.toString('utf8');
  }

  // Placeholder: install and wire pdf-parse/docx parser for production.
  return buffer.toString('utf8');
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get('file');
  const clientId = String(formData.get('clientId') || '');

  if (!(file instanceof File) || !clientId) {
    return NextResponse.json({ error: 'file and clientId are required' }, { status: 400 });
  }

  const text = await extractText(file);
  const chunks = chunkText(text);
  const provider = getLLMProvider();
  const vectors = await provider.embed(chunks);

  const document = await db.document.create({
    data: {
      clientId,
      filename: file.name,
      mimeType: file.type || 'application/octet-stream',
      sizeBytes: file.size,
      text
    }
  });

  const chunkRows = await Promise.all(
    chunks.map((content, index) =>
      db.chunk.create({
        data: {
          documentId: document.id,
          chunkIndex: index,
          content,
          qdrantId: crypto.randomUUID()
        }
      })
    )
  );

  await upsertChunks(
    chunkRows.map((chunk, index) => ({
      id: chunk.qdrantId,
      vector: vectors[index],
      payload: {
        clientId,
        documentId: document.id,
        chunkId: chunk.id,
        filename: file.name,
        content: chunk.content
      }
    }))
  );

  await audit('document.uploaded', { clientId, documentId: document.id, filename: file.name, chunks: chunks.length });
  await triggerUploadWebhook({ clientId, documentId: document.id, filename: file.name, chunks: chunks.length });

  return NextResponse.json({ documentId: document.id, chunks: chunks.length });
}
