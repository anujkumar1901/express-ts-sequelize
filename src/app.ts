import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import routes from './routes';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(pinoHttp());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api', routes);

// error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const map: Record<string, number> = { EMAIL_TAKEN: 409, INVALID_CREDENTIALS: 401, NOT_FOUND: 404 };
  const status = map[err?.message] ?? 500;
  const message = map[err?.message] ? err.message : 'Internal Server Error';
  if (status === 500) console.error(err);
  res.status(status).json({ message });
});

export default app;
