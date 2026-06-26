import { Router } from 'express';

import { ProdutoController } from '../controllers/produto.controller';
import { autenticar } from '../middlewares/auth';

const produtoRoutes = Router();
const produtoController = new ProdutoController();

produtoRoutes.use(autenticar);

produtoRoutes.get('/', (request, response, next) =>
  produtoController.listar(request, response).catch(next),
);
produtoRoutes.get('/:id', (request, response, next) =>
  produtoController.buscarPorId(request, response).catch(next),
);
produtoRoutes.post('/', (request, response, next) =>
  produtoController.criar(request, response).catch(next),
);
produtoRoutes.put('/:id', (request, response, next) =>
  produtoController.atualizar(request, response).catch(next),
);
produtoRoutes.delete('/:id', (request, response, next) =>
  produtoController.deletar(request, response).catch(next),
);

export { produtoRoutes };
