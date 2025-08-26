import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate';
import { LoginSchema } from '../schemas/auth.schema';

const r = Router();
r.post('/login', validate(LoginSchema), AuthController.login);
export default r;
