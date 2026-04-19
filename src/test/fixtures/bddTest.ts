import { createBdd, test as baseTest } from 'playwright-bdd';

export const test = baseTest.extend({
  world: async ({}, use) => {
    await use({});
  },
});

export const { Given, When, Then } = createBdd(test, { worldFixture: 'world' });
