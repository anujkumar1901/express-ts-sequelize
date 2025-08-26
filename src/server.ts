import { env } from './config/env';
import app from './app';
import { connectDB } from './db';

connectDB()
  .then(() => app.listen(env.PORT, () => console.log(`http://localhost:${env.PORT}`)))
  .catch((e) => {
    console.error('DB connect failed:', e);
    process.exit(1);
  });
