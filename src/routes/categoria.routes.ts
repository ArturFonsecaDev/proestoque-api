import { Router } from 'express';

import { CategoriaController } from '../controllers/categoria.controller';

const categoriaRoutes = Router();
const categoriaController = new CategoriaController();

categoriaRoutes.get('/', (request, response, next) =>
  categoriaController.listar(request, response).catch(next),
);
categoriaRoutes.get('/:id', (request, response, next) =>
  categoriaController.buscarPorId(request, response).catch(next),
);

export { categoriaRoutes };
