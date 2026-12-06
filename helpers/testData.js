import { randomUUID } from 'node:crypto';

export function uniqueAdData(overrides = {}) {
  const suffix = `${Date.now()}-${randomUUID().slice(0, 8)}`;
  return {
    title: `Тестовый товар ${suffix}`,
    description: `Описание автотеста ${suffix}`,
    price: 1500,
    quantity: 3,
    ...overrides,
  };
}

export const NOT_EXISTING_WORD = 'неттакогослова12345';

export function pricePattern(value) {
  const digits = String(value).split('').join('[\\s\\u00a0]*');
  return new RegExp(`^${digits}([,.]\\d{2})?[\\s\\u00a0]*₽$`);
}