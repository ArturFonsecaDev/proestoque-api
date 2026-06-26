import type { Request, Response } from 'express';

import { AppError } from '../middlewares/errorHandler';
import { prisma } from '../prisma/client';

export class CategoriaController {
  async listar(_request: Request, response: Response) {
    const categorias = await prisma.categoria.findMany({
      orderBy: {
        nome: 'asc',
      },
    });

    return response.json(categorias);
  }

  async buscarPorId(request: Request, response: Response) {
    const id = String(request.params.id);
    const categoria = await prisma.categoria.findUnique({
      where: {
        id,
      },
      include: {
        produtos: true,
      },
    });

    if (!categoria) {
      throw new AppError('Categoria nao encontrada.', 404);
    }

    return response.json(categoria);
  }
}
