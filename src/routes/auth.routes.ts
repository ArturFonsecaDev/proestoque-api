import { Router } from 'express';

import { AuthController } from '../controllers/auth.controller';
import { autenticar } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { loginSchema, registroSchema } from '../schemas/auth.schema';

const authRoutes = Router();
const authController = new AuthController();

authRoutes.post('/registro', validate(registroSchema), (request, response, next) =>
  authController.registrar(request, response).catch(next),
);
authRoutes.post('/login', validate(loginSchema), (request, response, next) =>
  authController.login(request, response).catch(next),
);
authRoutes.get('/me', autenticar, (request, response, next) =>
  authController.perfil(request, response).catch(next),
);

export { authRoutes };
