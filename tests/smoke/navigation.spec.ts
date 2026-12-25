import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { navigateToExplore } from '../../helpers/navigation';

test('TC02 - Navigate to Explore / Discover', async ({
  page,
  isMobile
}) => {

  // Initialise homepage
  const homePage = new HomePage(page);

  // Open homepage
  await homePage.open();

  // Reuse existing navigation helper
  await navigateToExplore(page, isMobile);

  // Verify correct destination
  const expectedPath = isMobile
    ? '/discover'
    : '/explore';

  await expect(page).toHaveURL(url =>
    url.pathname === expectedPath
  );

});