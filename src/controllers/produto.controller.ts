import type { Request, Response } from 'express';

import { AppError } from '../middlewares/errorHandler';
import { prisma } from '../prisma/client';

type ProdutoBody = {
  nome?: string;
  descricao?: string;
  preco?: number;
  estoque?: number;
  estoqueMinimo?: number;
  imagem?: string;
  categoriaId?: string;
};

export class ProdutoController {
  async listar(_request: Request, response: Response) {
    const produtos = await prisma.produto.findMany({
      include: {
        categoria: true,
      },
      orderBy: {
        criadoEm: 'desc',
      },
    });

    return response.json(produtos);
  }

  async buscarPorId(request: Request, response: Response) {
    const id = String(request.params.id);
    const produto = await prisma.produto.findUnique({
      where: {
        id,
      },
      include: {
        categoria: true,
      },
    });

    if (!produto) {
      throw new AppError('Produto nao encontrado.', 404);
    }

    return response.json(produto);
  }

  async criar(request: Request, response: Response) {
    const data = validateProdutoBody(request.body);
    await ensureCategoriaExists(data.categoriaId);

    const produto = await prisma.produto.create({
      data,
      include: {
        categoria: true,
      },
    });

    return response.status(201).json(produto);
  }

  async atualizar(request: Request, response: Response) {
    const id = String(request.params.id);
    const data = validateProdutoBody(request.body);

    await ensureProdutoExists(id);
    await ensureCategoriaExists(data.categoriaId);

    const produto = await prisma.produto.update({
      where: {
        id,
      },
      data,
      include: {
        categoria: true,
      },
    });

    return response.json(produto);
  }

  async deletar(request: Request, response: Response) {
    const id = String(request.params.id);

    await ensureProdutoExists(id);

    await prisma.produto.delete({
      where: {
        id,
      },
    });

    return response.status(204).send();
  }
}

function validateProdutoBody(body: ProdutoBody) {
  const requiredFields: Array<keyof ProdutoBody> = [
    'nome',
    'preco',
    'estoque',
    'estoqueMinimo',
    'categoriaId',
  ];
  const missingFields = requiredFields.filter((field) => body[field] === undefined || body[field] === '');

  if (missingFields.length > 0) {
    throw new AppError(`Campos obrigatorios ausentes: ${missingFields.join(', ')}.`, 400);
  }

  const preco = Number(body.preco);
  const estoque = Number(body.estoque);
  const estoqueMinimo = Number(body.estoqueMinimo);

  if (!Number.isFinite(preco) || preco <= 0) {
    throw new AppError('Preco deve ser maior que zero.', 400);
  }

  if (!Number.isInteger(estoque) || estoque < 0) {
    throw new AppError('Estoque deve ser um inteiro maior ou igual a zero.', 400);
  }

  if (!Number.isInteger(estoqueMinimo) || estoqueMinimo < 0) {
    throw new AppError('Estoque minimo deve ser um inteiro maior ou igual a zero.', 400);
  }

  return {
    nome: String(body.nome).trim(),
    descricao: body.descricao ? String(body.descricao).trim() : null,
    preco,
    estoque,
    estoqueMinimo,
    imagem: body.imagem ? String(body.imagem).trim() : null,
    categoriaId: String(body.categoriaId),
  };
}

async function ensureProdutoExists(id: string) {
  const produto = await prisma.produto.findUnique({
    where: {
      id,
    },
  });

  if (!produto) {
    throw new AppError('Produto nao encontrado.', 404);
  }
}

async function ensureCategoriaExists(id: string) {
  const categoria = await prisma.categoria.findUnique({
    where: {
      id,
    },
  });

  if (!categoria) {
    throw new AppError('Categoria nao encontrada.', 404);
  }
}
