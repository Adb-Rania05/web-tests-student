import { MainPage } from './mainPage.js';

export class FavoritesPage extends MainPage {
  constructor(page) {
    super(page);
    this.heading = page.locator('[data-marker="favorites-title"]');
    this.emptyMessage = page.getByRole('heading', { name: 'В избранном пока пусто' });
    this.searchInput = page.locator('[data-marker="favorites-search"]');
  }

  open() { return super.open('/favorites'); }

  async search(text) { await this.searchInput.fill(text); }
}