import { Router } from 'express';

import { categoriaRoutes } from './categoria.routes';
import { produtoRoutes } from './produto.routes';

const routes = Router();

routes.get('/health', (_request, response) => {
  return response.json({
    status: 'ok',
  });
});

routes.use('/produtos', produtoRoutes);
routes.use('/categorias', categoriaRoutes);

export { routes };
