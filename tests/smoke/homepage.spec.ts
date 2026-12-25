import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('TC01 - Homepage loads successfully', async ({ page }) => {

  const homePage = new HomePage(page);

  await homePage.open();

  await homePage.verifyHomePage();

});