# Build Order

1. Create auth and seed one organization/admin user.
2. Create client folder CRUD.
3. Add upload UI connected to `/api/upload`.
4. Replace placeholder PDF parsing with real `pdf-parse` and DOCX parsing.
5. Add OpenAI/local embedding provider implementations behind `LLMProvider`.
6. Add chat UI connected to `/api/chat`.
7. Add citation cards that link back to document chunks.
8. Add audit log page.
9. Add role-based access control.
10. Add n8n workflow import/export.
11. Harden security: SSO, IP restrictions, encryption, backups, and tenant isolation.
