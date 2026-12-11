import { test, expect } from './fixtures/test';

test.describe('Toronto Public Library catalogue search', () => {
  test('loads the public homepage and exposes catalogue search', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.searchInput).toBeVisible();
  });

  test('finds Harry Potter titles in the catalogue', async ({ homePage, searchResultsPage }) => {
    await homePage.open();
    await homePage.search('Harry Potter');
    await searchResultsPage.expectHarryPotterBook();
  });

  test('opens a Harry Potter book record and shows item details', async ({ homePage, searchResultsPage, page }) => {
    await homePage.open();
    await homePage.search('Harry Potter');
    await searchResultsPage.expectHarryPotterBook();
    await searchResultsPage.openFirstHarryPotterBook();
    await expect(page).toHaveURL(/\/v2\/record\//i);
    await expect(page.getByRole('heading', { name: /Harry Potter/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Title availability' })).toBeVisible();
    const currentFormatInfo = page
      .locator('main .cp-format-chooser-capsule .capsule__content--active .cp-bib-manifestation-info')
      .filter({ visible: true });
    await expect(currentFormatInfo).toBeVisible();
    await expect(currentFormatInfo).toContainText(/Current format, Book,/i);
  });

  test('returns results when query has extra whitespace and mixed case', async ({ homePage, searchResultsPage }) => {
    await homePage.open();
    await homePage.search('  hArRy pOtTeR  ');
    await searchResultsPage.expectHarryPotterBook();
  });

  test('handles an unlikely query with a clear empty state', async ({ homePage, searchResultsPage }) => {
    await homePage.open();
    await homePage.search('tpl-no-such-title-948201');
    await searchResultsPage.expectNoResultsMessage('tpl-no-such-title-948201');
  });

  test('handles a blank query without crashing', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.searchInput.fill('');
    await homePage.submitSearch();
    await expect(page).toHaveURL(/\/v2\/search/i);
    await expect(page.getByRole('heading', { name: 'No results found' })).toBeVisible();
  });
});
