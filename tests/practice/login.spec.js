import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { loadCredentials } from '../../configs/environment.js';

test('Пустая форма входа: два сообщения об ошибках', async ({ page }) => {
  // Arrange
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLoginForm();

  // Act
  await loginPopup.submit();

  // Assert
  await expect(loginPopup.emailError, 'ошибка email').toBeVisible();
  await expect(loginPopup.passwordError, 'ошибка пароля').toBeVisible();
});

test('Вход через API: в профиле виден email учебного аккаунта', async ({ authedPage }) => {
  // Arrange
  const { email } = loadCredentials();
  const profilePage = new ProfilePage(authedPage);

  // Act
  await profilePage.openViaMenu();

  // Assert
  await expect(profilePage.emailText(email), `в профиле виден ${email}`).toBeVisible();
});