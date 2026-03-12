import {CartPage} from '../page-objects/cart-page'
class InventoryPage {
    constructor(page){
        this.page = page;
        this.cartButton = page.locator('.shopping_cart_link')
    }

    async addItemToCart(itemName){
    await this.page
    .locator('#add-to-cart-'+itemName)
    .click();

    }

    async navToShoppingCart(){
        await this.cartButton.click();
        return new CartPage(this.page);
    }
}

module.exports = {InventoryPage};
