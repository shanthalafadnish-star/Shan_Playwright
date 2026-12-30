import { type Locator, type Page } from '@playwright/test'

export class CartPage {
    readonly page: Page;
    readonly cartItemName: Locator;
    readonly checkOutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItemName = page.locator(".inventory_item_name");
        this.checkOutButton = page.locator("#checkout");
    }

    async clickCheckOut() {
        await this.checkOutButton.click();
    }
}

