import { QdrantClient } from '@qdrant/js-client-rest';
import { RetrievedChunk } from './llm';

const collectionName = process.env.QDRANT_COLLECTION || 'accounting_docs';

export const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL || 'http://localhost:6333'
});

export async function ensureCollection(vectorSize = 384) {
  const collections = await qdrant.getCollections();
  const exists = collections.collections.some((collection) => collection.name === collectionName);

  if (!exists) {
    await qdrant.createCollection(collectionName, {
      vectors: { size: vectorSize, distance: 'Cosine' }
    });
  }
}

export async function upsertChunks(points: Array<{ id: string; vector: number[]; payload: Record<string, unknown> }>) {
  await ensureCollection(points[0]?.vector.length || 384);
  await qdrant.upsert(collectionName, {
    wait: true,
    points: points.map((point) => ({ id: point.id, vector: point.vector, payload: point.payload }))
  });
}

export async function searchChunks(vector: number[], clientId: string, limit = 6): Promise<RetrievedChunk[]> {
  await ensureCollection(vector.length);
  const result = await qdrant.search(collectionName, {
    vector,
    limit,
    filter: { must: [{ key: 'clientId', match: { value: clientId } }] }
  });

  return result.map((point) => ({
    chunkId: String(point.payload?.chunkId),
    documentId: String(point.payload?.documentId),
    filename: String(point.payload?.filename),
    content: String(point.payload?.content),
    score: point.score
  }));
}
