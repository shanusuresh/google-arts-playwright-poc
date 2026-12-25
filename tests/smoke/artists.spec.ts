import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { ArtistsPage } from '../../pages/ArtistsPage';
import { navigateToArtists } from '../../helpers/navigation';

test('TC05 - Navigate to Artists and open artist profile',
  async ({ page, isMobile }) => {

    const homePage = new HomePage(page);
    const artistsPage = new ArtistsPage(page);

    // Open homepage
    await homePage.open();

    // Navigate to Artists category
    await navigateToArtists(page, isMobile);

    // Verify category
    await expect(page).toHaveURL(
      /\/category\/artist(?:[/?#]|$)/
    );

    // Select Vincent van Gogh
    await artistsPage.openArtist('Vincent van Gogh');

    // Verify artist profile
    await artistsPage.verifyArtistProfile();

  }
);