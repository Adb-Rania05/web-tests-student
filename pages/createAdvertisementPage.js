import { expect } from '@playwright/test';
import { BasePage } from './basePage.js';
import { PHOTO_PATH } from '../configs/environment.js';

export class CreateAdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Новое объявление' });
    this.titleInput = page.locator('[data-marker="title-input"]');
    this.descriptionInput = page.locator('[data-marker="description-input"]');
    this.priceInput = page.locator('[data-marker="price-input"]');
    this.photoInput = page.locator('[data-marker="photo-input"]');
    this.quantityToggle = page.locator('[data-marker="quantity-toggle"]');
    this.quantityInput = page.locator('[data-marker="quantity-input"]');
    this.submitButton = page.locator('[data-marker="submit-button"]');

    this.titleError = page.locator('[data-marker="title-error"]');
    this.descriptionError = page.locator('[data-marker="description-error"]');
    this.photoError = page.locator('[data-marker="photo-error"]');
    this.priceError = page.locator('[data-marker="price-error"]');
    this.quantityError = page.locator('[data-marker="quantity-error"]');
  }

  open() { return super.open('/advertisements/create'); }

  async fill({ title, description, price, quantity }) {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.priceInput.fill(String(price));
    if (quantity !== undefined && quantity > 1) {
      await this.quantityToggle.click();
      await this.quantityInput.fill(String(quantity));
    }
    await this.photoInput.setInputFiles(PHOTO_PATH);
  }

  async submit() { await this.submitButton.click(); }

  async publish(data) {
    await this.fill(data);
    const responsePromise = this.page.waitForResponse((res) =>
      res.request().method() === 'POST' &&
      new URL(res.url()).pathname === '/api/v1/advertisement');
    await this.submit();
    const response = await responsePromise;
    const body = await response.text();
    expect(response.ok(), `Публикация: ожидали 2xx, получили ${response.status()} ${body}`).toBeTruthy();
    return JSON.parse(body);
  }
}