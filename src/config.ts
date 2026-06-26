import type { SignOptions } from 'jsonwebtoken';

export function getEnvVar(key: string) {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Variavel de ambiente ${key} nao configurada.`);
  }

  return value;
}

export const config = {
  port: Number(process.env.PORT) || 3333,
  jwt: {
    secret: getEnvVar('JWT_SECRET'),
    expiresIn: getEnvVar('JWT_EXPIRES_IN') as SignOptions['expiresIn'],
  },
};
