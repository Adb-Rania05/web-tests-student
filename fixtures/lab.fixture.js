import { test as authTest, expect } from './auth.fixture.js';
import { login } from '../helpers/auth.js';
import { loadCredentials } from '../configs/environment.js';
import { createAdvertisement, getAdvertisement, deleteAdvertisement, adOwnerId } from '../helpers/advertisements.js';
import { uniqueAdData } from '../helpers/testData.js';

export const test = authTest.extend({
  apiSession: async ({ request }, use) => {
    await use(await login(request, loadCredentials()));
  },

  adCleanup: async ({ request, apiSession }, use) => {
    const ids = new Set();
    await use({ track: (id) => ids.add(id) });
    for (const id of ids) {
      const ad = await getAdvertisement(request, id);
      if (!ad) continue;
      if (adOwnerId(ad) !== apiSession.user.id) continue;
      await deleteAdvertisement(request, apiSession.token, id);
    }
  },

  apiAd: async ({ request, apiSession, adCleanup }, use) => {
    await use(async (overrides = {}) => {
      const ad = await createAdvertisement(request, apiSession.token, uniqueAdData(overrides));
      adCleanup.track(ad.id);
      return ad;
    });
  },

  createRequests: async ({ page }, use) => {
    const urls = [];
    page.on('request', (req) => {
      if (req.method() === 'POST' && new URL(req.url()).pathname === '/api/v1/advertisement') urls.push(req.url());
    });
    await use(urls);
  },
});

export { expect };