import { Router } from 'express';

import { authRoutes } from './auth.routes';
import { categoriaRoutes } from './categoria.routes';
import { produtoRoutes } from './produto.routes';

const routes = Router();

routes.get('/health', (_request, response) => {
  return response.json({
    status: 'ok',
  });
});

routes.use('/auth', authRoutes);
routes.use('/produtos', produtoRoutes);
routes.use('/categorias', categoriaRoutes);

export { routes };
