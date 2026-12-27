import { expect, type Page } from '@playwright/test';

export type NavigationMode = 'desktop' | 'mobile';

export async function navigateToExplore(
  page: Page,
  mode: NavigationMode
) {

  if (mode === 'mobile') {

    const menuButton = page
      .getByRole('button', {
        name: 'Menu',
        exact: true
      })
      .filter({ visible: true });

    await expect(menuButton).toHaveCount(1);
    await menuButton.click();

    const exploreLink = page
      .getByRole('navigation')
      .getByRole('link', {
        name: 'Explore',
        exact: true
      });

    await expect(exploreLink).toBeVisible();
    await exploreLink.click();

  } else {

    const exploreLink = page.locator(
      'a[href="/explore"][data-gaaction="main-nav_clicked"]'
    );

    await expect(exploreLink).toHaveCount(1);
    await expect(exploreLink).toBeVisible();

    await exploreLink.click();
  }
}

export async function navigateToArtists(
  page: Page,
  mode: NavigationMode
) {

  if (mode === 'mobile') {

    const menuButton = page
      .getByRole('button', {
        name: 'Menu',
        exact: true
      })
      .filter({ visible: true });

    await expect(menuButton).toHaveCount(1);
    await menuButton.click();

    const artistsLink = page
      .getByRole('navigation')
      .getByRole('link', {
        name: 'Artists',
        exact: true
      });

    await expect(artistsLink).toBeVisible();
    await artistsLink.click();

  } else {

    await navigateToExplore(page, 'desktop');

    // Target Artists category card, not menu link
    const artistsLink = page.locator(
      'a[href="/category/artist"][data-gacategory="cards"]'
    );

    await expect(artistsLink).toHaveCount(1);
    await expect(artistsLink).toBeVisible();

    await artistsLink.click();
  }
}


/* export async function navigateToExplore(
    page: Page,
    isMobile: boolean
) {
    if (isMobile) {
        //Mobile Navigation
        const menuButton = page.getByRole('button', { name: 'Menu', exact: true }).filter({ visible: true });
        await expect(menuButton).toHaveCount(1);
        await menuButton.click();

        const exploreLink = page.getByRole('navigation').getByRole('link', { name: 'Explore', exact: true });
        await expect(exploreLink).toBeVisible();
        await exploreLink.click();

    }
    else {
        //Desktop Navigation
        const exploreLink = page.locator(
            'a[href="/explore"][data-gaaction="main-nav_clicked"]'
        );

        await expect(exploreLink).toBeVisible();
        await exploreLink.click();
    }
} */

/* export async function navigateToArtists(
    page: Page,
    isMobile: boolean
  ) {
  
    if (isMobile) {
  
      // Open mobile navigation menu
      const menuButton = page
        .getByRole('button', {
          name: 'Menu',
          exact: true
        })
        .filter({ visible: true });
  
      await expect(menuButton).toHaveCount(1);
      await expect(menuButton).toBeVisible();
  
      await menuButton.click();
  
      // Locate Artists inside the open menu
      const artistsLink = page
        .getByRole('navigation')
        .getByRole('link', {
          name: 'Artists',
          exact: true
        });
  
      await expect(artistsLink).toBeVisible();
  
      await artistsLink.click();
  
    } else {
  
      // Desktop: Navigate to Explore first
      await navigateToExplore(page, false);
  
      const artistsLink = page.getByRole('link', {
        name: /^Artists\b/i
      });
  
      await expect(artistsLink).toHaveCount(1);
      await expect(artistsLink).toBeVisible();
  
      await artistsLink.click();
    }
  } */

  

