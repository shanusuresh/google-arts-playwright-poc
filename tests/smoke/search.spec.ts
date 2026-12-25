import { test } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { SearchPage } from '../../pages/SearchPage';

test('TC03 - Search for an artist', async ({ page }) => {

  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);

  // Open homepage
  await homePage.open();

  // Open search
  await homePage.openSearch();

  // Search for artist
  await searchPage.searchFor('van Gogh');

  // Verify search URL
  await searchPage.verifySearchURL('van Gogh');

});