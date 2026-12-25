import { expect, type Page } from '@playwright/test';

export class ArtistsPage {

  constructor(private readonly page: Page) {}

  async openArtist(artistName: string) {

    const artistLink = this.page.getByRole('link', {
      name: new RegExp(`^${artistName}\\b`, 'i')
    });

    await expect(artistLink).toHaveCount(1);
    await expect(artistLink).toBeVisible();

    await artistLink.click();
  }

  async verifyArtistProfile() {

    await expect(this.page).toHaveURL(
      /\/entity\/vincent-van-gogh\/m07_m2/
    );
  }
}