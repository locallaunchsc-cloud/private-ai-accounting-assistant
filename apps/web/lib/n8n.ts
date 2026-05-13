export async function triggerUploadWebhook(payload: Record<string, unknown>) {
  const url = process.env.N8N_UPLOAD_WEBHOOK_URL;
  if (!url) return;

  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}
