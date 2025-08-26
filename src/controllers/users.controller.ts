import { Request, Response, NextFunction } from 'express';
import { UsersService } from '../services/users.service';

export const UsersController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(201).json(await UsersService.create(req.body)); }
    catch (e) { next(e); }
  },
  list: async (req, res, next) => {
    try {
      const page = Number(req.query.page || 1);
      const pageSize = Number(req.query.pageSize || 20);
      res.json(await UsersService.list(page, pageSize));
    } catch (e) { next(e); }
  },
  me: async (req, res, next) => {
    try { res.json(await UsersService.me(req.user!.sub)); }
    catch (e) { next(e); }
  },
  updateMe: async (req, res, next) => {
    try { res.json(await UsersService.updateMe(req.user!.sub, req.body)); }
    catch (e) { next(e); }
  }
};
