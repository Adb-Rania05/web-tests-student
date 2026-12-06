import { test, expect } from '../../fixtures/lab.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { LoginPage } from '../../pages/loginPage.js';
import { uniqueAdData } from '../../helpers/testData.js';

test('Пустая форма: три сообщения, форма открыта', async ({ authedPage }) => {
  const createPage = new CreateAdvertisementPage(authedPage);
  await createPage.open();
  await createPage.submit();

  await expect(createPage.titleError).toHaveText('Введите название объявления');
  await expect(createPage.descriptionError).toHaveText('Добавьте описание');
  await expect(createPage.photoError).toHaveText('Загрузите хотя бы одну фотографию');
  await expect(authedPage, 'форма осталась открытой').toHaveURL(/\/advertisements\/create/);
});

test('Цена 1 000 001 ₽: ошибка, значение в форме, запрос не отправлен', async ({ authedPage, createRequests }) => {
  const createPage = new CreateAdvertisementPage(authedPage);
  await createPage.open();
  await createPage.fill(uniqueAdData({ price: 1_000_001 }));
  await createPage.submit();

  await expect(createPage.priceError).toHaveText(/Цена не должна превышать 1[\s\u00a0]*000[\s\u00a0]*000[\s\u00a0]*₽/);
  await expect(createPage.priceInput, 'цена осталась в форме').toHaveValue(/1[\s\u00a0]*000[\s\u00a0]*001/);
  await expect(authedPage).toHaveURL(/\/advertisements\/create/);
  expect(createRequests, 'POST на создание не должен уйти').toHaveLength(0);
});

test('Количество 101: ошибка, значение в форме, запрос не отправлен', async ({ authedPage, createRequests }) => {
  const createPage = new CreateAdvertisementPage(authedPage);
  await createPage.open();
  await createPage.fill(uniqueAdData({ quantity: 101 }));
  await createPage.submit();

  await expect(createPage.quantityError).toHaveText(/Количество не должно превышать 100/);
  await expect(createPage.quantityInput, 'количество осталось в форме').toHaveValue('101');
  await expect(authedPage).toHaveURL(/\/advertisements\/create/);
  expect(createRequests, 'POST на создание не должен уйти').toHaveLength(0);
});

test('Гость: /advertisements/create переводит на /auth/login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/advertisements/create');

  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(loginPage.heading, 'заголовок «Вход в аккаунт»').toBeVisible();
});