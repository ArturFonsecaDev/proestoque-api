import { z } from 'zod';

export const registroSchema = z.object({
  nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.'),
  email: z.string().trim().email('E-mail invalido.'),
  senha: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres.'),
});

export const loginSchema = z.object({
  email: z.string().trim().email('E-mail invalido.'),
  senha: z.string().min(1, 'Senha e obrigatoria.'),
});

export type RegistroInput = z.infer<typeof registroSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
