export type RetrievedChunk = {
  chunkId: string;
  documentId: string;
  filename: string;
  content: string;
  score?: number;
};

export type Answer = {
  answer: string;
  citations: Array<{ filename: string; chunkId: string; quote: string }>;
};

export interface LLMProvider {
  embed(texts: string[]): Promise<number[][]>;
  answer(question: string, chunks: RetrievedChunk[]): Promise<Answer>;
}

function hashEmbedding(text: string, dimensions = 384): number[] {
  const vector = new Array(dimensions).fill(0);
  for (let i = 0; i < text.length; i++) {
    vector[i % dimensions] += text.charCodeAt(i) / 255;
  }
  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0)) || 1;
  return vector.map((value) => value / norm);
}

export class MockProvider implements LLMProvider {
  async embed(texts: string[]): Promise<number[][]> {
    return texts.map((text) => hashEmbedding(text));
  }

  async answer(question: string, chunks: RetrievedChunk[]): Promise<Answer> {
    if (chunks.length === 0) {
      return {
        answer: 'I could not find an answer in the uploaded documents.',
        citations: []
      };
    }

    const top = chunks.slice(0, 3);
    return {
      answer: `Based only on the retrieved documents, here are the most relevant notes for: "${question}"\n\n${top
        .map((chunk, index) => `${index + 1}. ${chunk.content.slice(0, 500)}...`)
        .join('\n\n')}`,
      citations: top.map((chunk) => ({
        filename: chunk.filename,
        chunkId: chunk.chunkId,
        quote: chunk.content.slice(0, 240)
      }))
    };
  }
}

export function getLLMProvider(): LLMProvider {
  return new MockProvider();
}
