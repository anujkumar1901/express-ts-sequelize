import { Router } from 'express';
import { UsersController } from '../controllers/users.controller';
import { validate } from '../middlewares/validate';
import { CreateUserSchema, UpdateMeSchema } from '../schemas/users.schema';
import { requireAuth } from '../middlewares/requireAuth';

const r = Router();

r.post('/', validate(CreateUserSchema), UsersController.create);
r.get('/', requireAuth, UsersController.list);
r.get('/me', requireAuth, UsersController.me);
r.patch('/me', requireAuth, validate(UpdateMeSchema), UsersController.updateMe);

export default r;
