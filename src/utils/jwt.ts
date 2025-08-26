import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export function signJwt(payload: object, expiresIn = '15m') {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
}
export function verifyJwt<T>(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as T;
}
