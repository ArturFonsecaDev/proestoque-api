import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { config } from '../config';
import { AppError } from './errorHandler';

type JwtPayload = {
  sub: string;
};

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
      };
    }
  }
}

export function autenticar(request: Request, _response: Response, next: NextFunction) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token nao fornecido.', 401);
  }

  const [, token] = authHeader.split(' ');

  if (!token) {
    throw new AppError('Token nao fornecido.', 401);
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;

    request.user = {
      id: decoded.sub,
    };

    return next();
  } catch {
    throw new AppError('Token invalido.', 401);
  }
}
