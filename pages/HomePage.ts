import { expect, type Page } from '@playwright/test';

export class HomePage {

  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/', {
      waitUntil: 'domcontentloaded'
    });
  }

  async verifyHomePage() {
    await expect(this.page).toHaveTitle(
      /Google Arts & Culture/i
    );
  }

  async openSearch() {
    const searchButton = this.page.getByRole('button', {
      name: 'Search',
      exact: true
    });

    await expect(searchButton).toBeVisible();

    await searchButton.click();
  }
}