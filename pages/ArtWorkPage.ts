import { expect, type Page } from '@playwright/test';

export class ArtworkPage {

  constructor(private readonly page: Page) {}

  async verifyArtworkTitle(artworkName: string) {

    const artworkHeading = this.page.getByRole('heading', {
      name: artworkName,
      exact: true
    });

    await expect(artworkHeading).toBeVisible();
  }

  async verifyArtworkURL() {

    await expect(this.page).toHaveURL(
      /\/asset\//
    );
  }
}