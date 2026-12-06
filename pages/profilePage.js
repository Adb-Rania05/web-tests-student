import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.userMenuButton = page.locator('[data-marker="user-menu-button"]');
    this.profileLink = page.getByRole('menuitem', { name: /профиль|кабинет/i })
      .or(page.getByRole('button', { name: /профиль|кабинет/i }))
      .or(page.getByRole('link', { name: /профиль|кабинет/i }))
      .first();
  }

  async openViaMenu() {
    await this.userMenuButton.click();
    await this.profileLink.click();
  }

  emailText(email) { return this.page.getByText(email, { exact: true }); }
}