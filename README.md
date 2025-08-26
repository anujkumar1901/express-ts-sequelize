# Express + TypeScript + Sequelize (JWT, Zod, Ready for GitHub)

Production-friendly starter for an Express API using TypeScript, Sequelize (Postgres), JWT auth, Zod validation, ESLint/Prettier, Jest, Docker, and GitHub Actions.

## Quick Start

```bash
cp .env.example .env

# Install deps
npm ci

# Run DB (optional via Docker)
docker compose up -d db

# Run migrations
npm run db:migrate

# Dev server
npm run dev
# -> http://localhost:3000/health
```

### Endpoints
- `POST /api/users` — register `{ name, email, password, phone? }`
- `POST /api/auth/login` — `{ email, password }` -> `{ token, user }`
- `GET /api/users/me` — requires `Authorization: Bearer <token>`
- `GET /api/users` — paginated list (protected) `?page=1&pageSize=20`
- `PATCH /api/users/me` — update name/phone (protected)

### Scripts
- `npm run dev` — ts-node-dev
- `npm run build` — compile TS to `dist/`
- `npm start` — run compiled build
- `npm run db:migrate` — apply migrations
- `npm run db:migrate:undo` — rollback last migration
- `npm test` — Jest tests
- `npm run lint` / `npm run format` — lint/format

### Docker (API + DB)
```bash
docker compose up --build
# API -> http://localhost:3000
```

### GitHub Actions CI
- Node 20
- Starts Postgres service
- Builds, migrates (test env), runs tests

### Swap to MySQL
- Install `mysql2`
- Update `sequelize.config.cjs` dialect/credentials
- Update env vars

### Notes
- Do not call `sequelize.sync()` in production — use migrations.
- JWT is short-lived (15m); add refresh tokens & Redis if needed.
- Consider OpenAPI, rate limiting, pino transports, and OTel for tracing.
