import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = page.locator('[data-marker="email-input"]');
    this.passwordInput = page.locator('[data-marker="password-input"]');
    this.submitButton = page.locator('[data-marker="login-submit-button"]');
    this.registerLink = page.locator('[data-marker="register-link"]');
    this.emailError = page.getByText('Email обязателен', { exact: true });
    this.passwordError = page.getByText('Пароль обязателен', { exact: true });
  }

  async fill(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit() { await this.submitButton.click(); }
}