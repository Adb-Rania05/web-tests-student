import { expect } from '@playwright/test';
import { baseURL } from '../configs/environment.js';

export async function login(request, credentials) {
  const response = await request.post('/api/v1/auth/login', { data: credentials });
  const body = await response.text();
  expect(response.ok(), `Логин ${credentials.email}: ожидали 2xx, получили ${response.status()} ${body}`).toBeTruthy();
  const { user, token } = JSON.parse(body);
  return { user, token };
}

export async function applyAuthToLocalStorage(page, auth) {
  const origin = new URL(baseURL()).origin;
  await page.addInitScript(({ user, token, origin }) => {
    if (location.origin !== origin) return;
    localStorage.setItem('auth-storage', JSON.stringify({ state: { user, token }, version: 0 }));
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem('auth_token', token);
  }, { ...auth, origin });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
}