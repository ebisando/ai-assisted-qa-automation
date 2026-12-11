import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { SearchResultsPage } from '../pages/search-results-page';

type TplFixtures = {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
};

export const test = base.extend<TplFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
});

export { expect };
