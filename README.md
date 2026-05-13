# Private AI Accounting Assistant

Private AI Accounting Assistant is a document assistant starter project for accounting firms. It is designed to help teams upload client documents, search them, ask grounded questions, and keep an audit trail of document and chat activity.

## Tech Stack

- Next.js
- TypeScript
- Prisma
- PostgreSQL
- Qdrant
- n8n webhook integration
- Swappable LLM provider layer

## Repository Structure

```text
apps/web/          Next.js application
apps/web/app/      App Router pages and API routes
apps/web/lib/      Shared application utilities
apps/web/prisma/   Prisma schema
docs/              Project notes and demo docs
infra/n8n/         n8n workflow examples
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env
```

3. Start local infrastructure:

```bash
docker compose up -d
```

4. Prepare the database:

```bash
npm run db:push
```

5. Start the development server:

```bash
npm run dev
```

The web app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` starts the Next.js development server.
- `npm run build` builds the web application.
- `npm run start` starts the built web application.
- `npm run db:push` syncs the Prisma schema to the local database.
- `npm run db:studio` opens Prisma Studio.

## Basic Usage

1. Copy `.env.example` to `.env` and fill in provider secrets as needed.
2. Start PostgreSQL and Qdrant with Docker Compose.
3. Run the database setup command.
4. Launch the web app locally.
5. Use the app routes and API endpoints to upload documents, query documents, and inspect audit logs as the MVP evolves.

## Safety Note

The assistant should answer from uploaded client documents and cite its sources. It should avoid answering tax, legal, or client-specific questions from general knowledge when the source documents do not contain the answer.
