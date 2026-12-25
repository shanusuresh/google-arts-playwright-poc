import { test } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { SearchPage } from '../../pages/SearchPage';
import { ArtworkPage } from '../../pages/ArtWorkPage';

test('TC04 - Open artwork from search results', async ({ page }) => {

  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);
  const artworkPage = new ArtworkPage(page);

  const searchTerm = 'van Gogh';
  const artworkName = 'The potato eaters';

  // Step 1: Open homepage
  await homePage.open();

  // Step 2: Open search
  await homePage.openSearch();

  // Step 3: Search for artist
  await searchPage.searchFor(searchTerm);

  // Step 4: Verify search navigation
  await searchPage.verifySearchURL(searchTerm);

  // Step 5: Select artwork
  await searchPage.openArtwork(artworkName);

  // Step 6: Verify artwork details
  await artworkPage.verifyArtworkURL();

  await artworkPage.verifyArtworkTitle(artworkName);

});