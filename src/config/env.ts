import 'dotenv/config';

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 3000),
  DB: {
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT || 5432),
    name: process.env.DB_NAME!,
    user: process.env.DB_USER!,
    pass: process.env.DB_PASS!,
    dialect: 'postgres' as const
  },
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret'
};
