import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getLLMProvider } from '@/lib/llm';
import { searchChunks } from '@/lib/qdrant';
import { audit } from '@/lib/audit';

const schema = z.object({
  clientId: z.string().min(1),
  question: z.string().min(1)
});

export async function POST(request: NextRequest) {
  const body = schema.parse(await request.json());
  const provider = getLLMProvider();
  const [queryVector] = await provider.embed([body.question]);
  const chunks = await searchChunks(queryVector, body.clientId);
  const answer = await provider.answer(body.question, chunks);

  await audit('chat.answered', {
    clientId: body.clientId,
    question: body.question,
    citations: answer.citations.map((citation) => citation.chunkId)
  });

  return NextResponse.json(answer);
}
