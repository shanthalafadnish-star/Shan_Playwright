import {type Locator, type Page} from '@playwright/test'

export class InventoryPage{
    readonly page : Page;
    readonly backpackAddButton : Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor (page:Page){
        this.page = page;
        this.backpackAddButton = page.getByRole('button',{name: 'Add to cart'}).first();
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    async addbackpacktoCart(){
        await this.backpackAddButton.click();
    }

     async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

}

