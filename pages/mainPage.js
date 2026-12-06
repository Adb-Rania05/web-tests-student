import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginButton = page.getByRole('button', { name: /вход|войти/i })
      .or(page.getByRole('link', { name: /вход|войти/i }))
      .locator('visible=true')
      .first();
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
    this.myAdsLink = page.locator('[data-marker="my-ads-link"]');
    this.favoritesLink = page.locator('[data-marker="favorites-link"], [data-marker="favorites-link-guest"]');
  }

  open(path = '/') { return super.open(path); }

  async openLoginForm() { await this.loginButton.click(); }

  async search(text) {
    await this.searchInput.fill(text);
    await this.searchInput.press('Enter');
  }

  async clearSearch() { await this.searchInput.fill(''); }

  cardByTitle(title) { return this.cards.filter({ has: this.page.getByText(title, { exact: true }) }); }
  cardTitle(title) { return this.cardByTitle(title).locator('[data-marker="ad-card-title"]'); }
  cardLink(title)  { return this.cardByTitle(title).locator('a'); }
  heart(title)     { return this.cardByTitle(title).locator('[data-marker="favorite-button"]'); }

  async openCard(title) { await this.cardLink(title).click(); }
  async openMyAdvertisements() { await this.myAdsLink.click(); }
  async openFavorites() { await this.favoritesLink.click(); }

  async addToFavorites(title) {
    await this.search(title);
    // ждём результат поиска и пока сетка доедет, иначе клик потеряется при перерисовке
    await this.cardByTitle(title).waitFor({ state: 'visible' });
    await this.page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
    await this.heart(title).click();
  }
}