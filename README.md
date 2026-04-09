# UX Feedback SaaS MVP

A minimal SaaS MVP for turning user feedback into actionable UX decisions.

## Stack

- React + Vite frontend
- Node.js + Express backend
- Context API for client state
- In-memory data store for MVP simplicity

## Project structure

```text
client/   React application
server/   Express REST API
```

## Run locally

Install dependencies in each app:

```bash
cd server && npm install
cd ../client && npm install
```

Start the API:

```bash
cd server
npm run dev
```

Start the frontend:

```bash
cd client
npm run dev
```

The frontend expects the API at `http://localhost:4000`.

## MVP notes

- Authentication uses in-memory email/password users and token sessions.
- Feedback entries are manually created in the dashboard.
- AI summary is simulated with backend heuristics for an MVP-friendly workflow.
- Insights are generated from feedback tags and repeated themes.

