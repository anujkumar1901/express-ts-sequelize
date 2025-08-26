import bcrypt from 'bcryptjs';
export const hash = (s: string) => bcrypt.hash(s, 10);
export const verify = (s: string, hashStr: string) => bcrypt.compare(s, hashStr);
