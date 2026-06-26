import bcrypt from 'bcrypt';
import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { config } from '../config';
import { AppError } from '../middlewares/errorHandler';
import { prisma } from '../prisma/client';
import type { LoginInput, RegistroInput } from '../schemas/auth.schema';

function gerarToken(userId: string) {
  return jwt.sign({}, config.jwt.secret, {
    subject: userId,
    expiresIn: config.jwt.expiresIn,
  });
}

function sanitizeUsuario(usuario: { id: string; nome: string; email: string; criadoEm: Date }) {
  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    criadoEm: usuario.criadoEm,
  };
}

export class AuthController {
  async registrar(request: Request, response: Response) {
    const { nome, email, senha } = request.body as RegistroInput;
    const usuarioExistente = await prisma.usuario.findUnique({
      where: {
        email,
      },
    });

    if (usuarioExistente) {
      throw new AppError('E-mail ja cadastrado.', 409);
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
      },
    });
    const token = gerarToken(usuario.id);

    return response.status(201).json({
      usuario: sanitizeUsuario(usuario),
      token,
    });
  }

  async login(request: Request, response: Response) {
    const { email, senha } = request.body as LoginInput;
    const usuario = await prisma.usuario.findUnique({
      where: {
        email,
      },
    });

    if (!usuario) {
      throw new AppError('E-mail ou senha invalidos.', 401);
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
      throw new AppError('E-mail ou senha invalidos.', 401);
    }

    const token = gerarToken(usuario.id);

    return response.json({
      usuario: sanitizeUsuario(usuario),
      token,
    });
  }

  async perfil(request: Request, response: Response) {
    const userId = request.user?.id;

    if (!userId) {
      throw new AppError('Token invalido.', 401);
    }

    const usuario = await prisma.usuario.findUnique({
      where: {
        id: userId,
      },
    });

    if (!usuario) {
      throw new AppError('Usuario nao encontrado.', 404);
    }

    return response.json(sanitizeUsuario(usuario));
  }
}
