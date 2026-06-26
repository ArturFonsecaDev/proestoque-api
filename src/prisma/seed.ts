import { prisma } from './client';

const categorias = [
  {
    nome: 'Alimentos',
    descricao: 'Produtos alimenticios em geral',
  },
  {
    nome: 'Bebidas',
    descricao: 'Bebidas frias, quentes e itens relacionados',
  },
  {
    nome: 'Limpeza',
    descricao: 'Produtos de limpeza domestica e comercial',
  },
  {
    nome: 'Higiene',
    descricao: 'Produtos de higiene pessoal',
  },
  {
    nome: 'Mercearia',
    descricao: 'Itens basicos de mercearia',
  },
];

async function main() {
  for (const categoria of categorias) {
    await prisma.categoria.upsert({
      where: {
        nome: categoria.nome,
      },
      update: {
        descricao: categoria.descricao,
      },
      create: categoria,
    });
  }

  console.log('Seed executado com sucesso.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
