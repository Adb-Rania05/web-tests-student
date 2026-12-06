import fs from 'node:fs';
import path from 'node:path';
import { expect } from '@playwright/test';
import { PHOTO_PATH } from '../configs/environment.js';

const AD_PATH = '/api/v1/advertisement'; // единственное число, id — в query (проверено по swagger и живым запросом)

export async function createAdvertisement(request, token, data) {
  const ext = path.extname(PHOTO_PATH).toLowerCase();
  const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const response = await request.post(AD_PATH, {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      title: data.title,
      description: data.description,
      price: String(data.price),
      quantity: String(data.quantity),
      photos: { name: `ad-photo${ext || '.jpg'}`, mimeType, buffer: fs.readFileSync(PHOTO_PATH) },
    },
  });
  const body = await response.text();
  expect(response.status(), `API create: ожидали 201, получили ${response.status()} ${body}`).toBe(201);
  return JSON.parse(body); // { id, title, price, quantity, user_id, photos, ... }
}

export async function getAdvertisement(request, id) {
  const response = await request.get(`${AD_PATH}?id=${id}`);
  if (response.status() === 404) return null;
  const body = await response.text();
  expect(response.ok(), `API get ${id}: получили ${response.status()} ${body}`).toBeTruthy();
  return JSON.parse(body);
}

export async function deleteAdvertisement(request, token, id) {
  const response = await request.delete(`${AD_PATH}?id=${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const body = await response.text();
  expect(response.status(), `API delete ${id}: ожидали 204, получили ${response.status()} ${body}`).toBe(204);
}

export function adOwnerId(ad) {
  return ad.user?.id ?? ad.user_id;
}