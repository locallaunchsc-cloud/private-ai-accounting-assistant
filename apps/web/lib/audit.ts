import { db } from './db';

export async function audit(action: string, metadata: Record<string, unknown>, userId?: string) {
  await db.auditLog.create({
    data: { action, metadata, userId }
  });
}
