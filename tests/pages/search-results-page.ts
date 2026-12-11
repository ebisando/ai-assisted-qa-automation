import { expect, type Page } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async expectHarryPotterBook(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: /Search result items/i })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: /Harry Potter and the Philosopher's Stone, Book/i })).toBeVisible();
  }

  async openFirstHarryPotterBook(): Promise<void> {
    await this.page.getByRole('link', { name: /Harry Potter and the Philosopher's Stone, Book/i }).first().click();
  }

  async expectNoResultsMessage(query: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name: `Nothing found for ${query}.` })).toBeVisible();
  }
}
