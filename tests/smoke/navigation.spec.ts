import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { navigateToExplore } from '../../helpers/navigation';
import { getNavigationMode } from '../../helpers/navigationMode';

test('TC02 - Navigate to Explore / Discover',
  async ({ page, isMobile }, testInfo) => {

    const homePage = new HomePage(page);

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

    await navigateToExplore(page, mode);

    const expectedPath =
      mode === 'mobile' ? '/discover' : '/explore';

    await expect(page).toHaveURL(url =>
      url.pathname === expectedPath
    );

  }
);