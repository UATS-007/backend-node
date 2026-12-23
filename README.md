# backend-node

Node.js backend API skeleton.

## Requirements

- Node.js 18+

## Setup

```bash
npm install
```

## Run

Development mode with auto-restart:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

By default the server runs at [http://localhost:3000](http://localhost:3000).

## Endpoints

- Health check: [http://localhost:3000/health](http://localhost:3000/health)
- API docs: [http://localhost:3000/docs](http://localhost:3000/docs)

`GET /health` returns:

```json
{ "message": "ok" }
```

## Format

```bash
npm run format
npm run format:check
```

## Test and build

```bash
npm test
npm run build
```
