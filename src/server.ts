import 'dotenv/config';

import { app } from './app';
import { prisma } from './prisma/client';

const PORT = Number(process.env.PORT) || 3333;

async function startServer() {
  await prisma.$connect();

  app.listen(PORT, () => {
    console.log(`API ProEstoque rodando em http://localhost:${PORT}`);
  });
}

startServer().catch(async (error) => {
  console.error('Erro ao iniciar servidor:', error);
  await prisma.$disconnect();
  process.exit(1);
});
