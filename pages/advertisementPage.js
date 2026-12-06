import { BasePage } from './basePage.js';

export class AdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.root = page.locator('[data-marker="ad-detail-page"]');
    this.title = page.locator('[data-marker="ad-title"]');
    this.description = page.locator('[data-marker="ad-description"]');
    this.price = page.locator('[data-marker="ad-price"]');
    this.photo = this.root.locator('img').first();
    this.quantity = page.locator('[data-marker="ad-quantity"]')
      .or(this.root.getByText(/\d+\s*шт/).first());
  }
}