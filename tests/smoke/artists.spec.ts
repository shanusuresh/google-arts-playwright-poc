import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { ArtistsPage } from '../../pages/ArtistsPage';
import { navigateToArtists } from '../../helpers/navigation';
import { getNavigationMode } from '../../helpers/navigationMode';

test('TC05 - Navigate to Artists and open artist profile',
  async ({ page, isMobile }, testInfo) => {

    const homePage = new HomePage(page);
    const artistsPage = new ArtistsPage(page);

    await homePage.open();

    const mode = getNavigationMode(
      isMobile,
      testInfo.project.name
    );

    console.log({
      project: testInfo.project.name,
      isMobile,
      navigationMode: mode
    });

    await navigateToArtists(page, mode);

    await expect(page).toHaveURL(
      /\/category\/artist(?:[/?#]|$)/
    );

    await artistsPage.openArtist('Vincent van Gogh');

    await artistsPage.verifyArtistProfile();

  }
);