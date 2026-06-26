import type { ErrorRequestHandler } from 'express';

export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      erro: error.message,
    });
  }

  console.error(error);

  return response.status(500).json({
    erro: 'Erro interno do servidor.',
  });
};
