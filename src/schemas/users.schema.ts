import { z } from 'zod';

export const CreateUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8)
});
export type CreateUserDTO = z.infer<typeof CreateUserSchema>;

export const UpdateMeSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional()
});
export type UpdateMeDTO = z.infer<typeof UpdateMeSchema>;
