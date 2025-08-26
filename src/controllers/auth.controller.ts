import { Request, Response, NextFunction } from 'express';
import { UsersService } from '../services/users.service';

export const AuthController = {
  login: async (req: Request, res: Response, next: NextFunction) => {
    try { res.json(await UsersService.login(req.body)); }
    catch (e) { next(e); }
  }
};
