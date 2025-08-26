import { Sequelize } from 'sequelize';
import { env } from '../config/env';
import { initUserModel, User } from '../models/User';

export const sequelize = new Sequelize(env.DB.name, env.DB.user, env.DB.pass, {
  host: env.DB.host,
  port: env.DB.port,
  dialect: env.DB.dialect,
  logging: env.NODE_ENV === 'development' ? console.log : false
});

initUserModel(sequelize);

export const models = { User };

export async function connectDB() {
  await sequelize.authenticate();
}
