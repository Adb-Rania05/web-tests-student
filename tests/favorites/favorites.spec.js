import { test, expect } from '../../fixtures/lab.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';
import { NOT_EXISTING_WORD } from '../../helpers/testData.js';

test('Избранное впервые: заголовок, пусто, карточек нет', async ({ page }) => {
  const favorites = new FavoritesPage(page);
  await favorites.open();

  await expect(favorites.heading).toHaveText('Избранное');
  await expect(favorites.emptyMessage).toBeVisible();
  await expect(favorites.cards).toHaveCount(0);
});

test('Сердечко в каталоге: выбрано, в избранном та же карточка и ID', async ({ page, apiAd }) => {
  const ad = await apiAd();
  const catalog = new MainPage(page);
  const favorites = new FavoritesPage(page);

  await catalog.open();
  await catalog.addToFavorites(ad.title);
  await expect(catalog.heart(ad.title), 'сердечко в каталоге выбрано').toHaveAttribute('data-favorited', 'true');

  await favorites.open();
  await expect(favorites.cardTitle(ad.title), 'точное название в избранном').toHaveText(ad.title);
  await expect(favorites.cardLink(ad.title), 'ID карточки в избранном').toHaveAttribute('href', `/advertisements/${ad.id}`);
});

test('Избранное переживает перезагрузку страницы', async ({ page, apiAd }) => {
  const ad = await apiAd();
  const catalog = new MainPage(page);
  const favorites = new FavoritesPage(page);

  await catalog.open();
  await catalog.addToFavorites(ad.title);
  await favorites.open();
  await page.reload({ waitUntil: 'domcontentloaded' });

  await expect(favorites.cardTitle(ad.title), 'карточка после перезагрузки').toHaveText(ad.title);
  await expect(favorites.heart(ad.title), 'сердечко после перезагрузки выбрано').toHaveAttribute('data-favorited', 'true');
});

test('Удаление из избранного: список пуст, сердечко в каталоге снято', async ({ page, apiAd }) => {
  const ad = await apiAd();
  const catalog = new MainPage(page);
  const favorites = new FavoritesPage(page);

  await catalog.open();
  await catalog.addToFavorites(ad.title);
  await favorites.open();
  await favorites.heart(ad.title).click();

  await expect(favorites.cards, 'избранное пустое').toHaveCount(0);
  await expect(favorites.emptyMessage).toBeVisible();

  await catalog.open();
  await catalog.search(ad.title);
  await expect(catalog.heart(ad.title), 'сердечко в каталоге не выбрано').toHaveAttribute('data-favorited', 'false');
});

test('Поиск без совпадений: пусто; очистка: обе карточки выбранными', async ({ page, apiAd }) => {
  const first = await apiAd();
  const second = await apiAd();
  const catalog = new MainPage(page);
  const favorites = new FavoritesPage(page);

  await catalog.open();
  await catalog.addToFavorites(first.title);
  await catalog.addToFavorites(second.title);

  await favorites.open();
  await favorites.search(NOT_EXISTING_WORD);
  await expect(favorites.cards, 'поиск без совпадений').toHaveCount(0);
  await expect(favorites.emptyMessage).toBeVisible();

  await favorites.clearSearch();
  await expect(favorites.cards, 'после очистки обе карточки').toHaveCount(2);
  await expect(favorites.cardTitle(first.title)).toHaveText(first.title);
  await expect(favorites.cardTitle(second.title)).toHaveText(second.title);
  await expect(favorites.heart(first.title)).toHaveAttribute('data-favorited', 'true');
  await expect(favorites.heart(second.title)).toHaveAttribute('data-favorited', 'true');
});