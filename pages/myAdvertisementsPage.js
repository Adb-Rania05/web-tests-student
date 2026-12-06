import { BasePage } from './basePage.js';

export class MyAdvertisementsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('[data-marker="my-ads-title"]');
    this.cards = page.locator('[data-marker="my-ad-card"]');
    this.loadMoreButton = page.locator('[data-marker="load-more-button"]');
  }

  open() { return super.open('/my/advertisements'); }

  cardByTitle(title) { return this.cards.filter({ has: this.page.getByText(title, { exact: true }) }); }
  cardTitle(title) { return this.cardByTitle(title).locator('[data-marker="my-ad-card-title"]'); }
  cardLink(title)  { return this.cardByTitle(title).locator('a'); }
}