import { test, expect } from '../../fixtures/lab.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { MyAdvertisementsPage } from '../../pages/myAdvertisementsPage.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { AdvertisementPage } from '../../pages/advertisementPage.js';
import { uniqueAdData, pricePattern } from '../../helpers/testData.js';

test('Публикация: «Мои объявления», поиск и карточка', async ({ authedPage, adCleanup }) => {
  const data = uniqueAdData();
  const createPage = new CreateAdvertisementPage(authedPage);
  const mainPage = new MainPage(authedPage);
  const myAds = new MyAdvertisementsPage(authedPage);
  const adPage = new AdvertisementPage(authedPage);

  await createPage.open();
  const created = await createPage.publish(data);
  adCleanup.track(created.id);

  await mainPage.open();
  await mainPage.openMyAdvertisements();
  await expect(myAds.heading, 'раздел «Мои объявления»').toBeVisible();
  await expect(myAds.cardTitle(data.title), 'точное название в «Моих объявлениях»').toHaveText(data.title);

  await mainPage.open();
  await mainPage.search(data.title);
  await expect(mainPage.cardTitle(data.title), 'точное название в выдаче поиска').toHaveText(data.title);

  await mainPage.openCard(data.title);
  await expect(adPage.title, 'название в карточке').toHaveText(data.title);
  await expect(adPage.description, 'описание в карточке').toHaveText(data.description);
  await expect(adPage.price, `цена в карточке: ${data.price} ₽`).toHaveText(pricePattern(data.price));
  await expect(adPage.quantity, `количество в карточке: ${data.quantity}`).toContainText(String(data.quantity));
  await expect(adPage.photo, 'фотография в карточке').toBeVisible();
});