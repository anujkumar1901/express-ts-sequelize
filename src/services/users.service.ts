import { models } from '../db';
import { CreateUserDTO, UpdateMeDTO } from '../schemas/users.schema';
import { hash, verify } from '../utils/crypto';
import { signJwt } from '../utils/jwt';
import { LoginDTO } from '../schemas/auth.schema';

export const UsersService = {
  async create(input: CreateUserDTO) {
    const exists = await models.User.findOne({ where: { email: input.email } });
    if (exists) throw new Error('EMAIL_TAKEN');
    const password = await hash(input.password);
    const user = await models.User.create({ ...input, password });
    return sanitize(user.toJSON());
  },

  async login(input: LoginDTO) {
    const user = await models.User.findOne({ where: { email: input.email } });
    if (!user) throw new Error('INVALID_CREDENTIALS');
    const ok = await verify(input.password, user.password);
    if (!ok) throw new Error('INVALID_CREDENTIALS');
    const token = signJwt({ sub: user.id, email: user.email }, '15m');
    return { user: sanitize(user.toJSON()), token };
  },

  async me(userId: string) {
    const user = await models.User.findByPk(userId);
    if (!user) throw new Error('NOT_FOUND');
    return sanitize(user.toJSON());
  },

  async list(page = 1, pageSize = 20) {
    const offset = (page - 1) * pageSize;
    const { rows, count } = await models.User.findAndCountAll({
      offset, limit: pageSize, order: [['createdAt', 'DESC']],
      attributes: { exclude: ['password'] }
    });
    return { data: rows, page, pageSize, total: count };
  },

  async updateMe(userId: string, input: UpdateMeDTO) {
    const user = await models.User.findByPk(userId);
    if (!user) throw new Error('NOT_FOUND');
    await user.update(input);
    return sanitize(user.toJSON());
  }
};

function sanitize(u: any) {
  const { password, ...rest } = u;
  return rest;
}
