import path from 'node:path';

export function baseURL() {
  return process.env.BASE_URL || 'https://testboard.avito.com';
}

export function loadCredentials() {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;
  if (!email || !password) {
    throw new Error('Заполните E2E_USER_EMAIL и E2E_USER_PASSWORD в локальном .env');
  }
  return { email, password };
}

export const PHOTO_PATH = path.resolve('assets/ad-photo.jpg');