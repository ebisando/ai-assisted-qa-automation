import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    // TPL exposes catalogue search in the page header; use semantic locator first.
    this.searchInput = page.getByRole('searchbox').first();
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page).toHaveTitle(/Toronto Public Library/i);
    const openSearch = this.page.getByRole('button', { name: /open search form/i });
    if (await openSearch.isVisible()) await openSearch.click();
    await expect(this.searchInput).toBeVisible();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async submitSearch(): Promise<void> {
    const searchForm = this.searchInput.locator('xpath=ancestor::form[1]');
    await searchForm.getByRole('button', { name: /^Search$/i }).click();
  }
}
