import { expect, type Page } from '@playwright/test';

export class SearchPage {

    constructor(private readonly page: Page) { }

    async searchFor(searchTerm: string) {

        // Locate search textbox
        const searchInput = this.page.getByRole('textbox', {
            name: 'Search or select a suggestion.'
        });

        await expect(searchInput).toBeVisible();

        // Enter search term
        await searchInput.fill(searchTerm);

        await expect(searchInput).toHaveValue(searchTerm);

        // Submit search
        await searchInput.press('Enter');
    }

    async verifySearchURL(searchTerm: string) {

        await expect(this.page).toHaveURL(url => {

            return (
                url.pathname === '/search' &&
                url.searchParams.get('q') === searchTerm
            );

        });
    }

    async openArtwork(artworkName: string) {
        // Locate and select artwork
        const artworkLink = this.page.getByRole('link', {
            name: artworkName,
            exact: true
        });
        // await expect(this.page.getByRole('link', { name: 'Camera Dial an Artist Have an' })).toBeVisible();
        await expect(artworkLink).toHaveCount(1);
        await expect(artworkLink).toBeVisible();
        await artworkLink.click();
    }
}