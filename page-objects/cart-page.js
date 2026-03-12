class CartPage{
    constructor(page){
        this.page = page;        
    }
    getCartItems(){
        // await expect(this.page.locator('.cart_item')).toHaveCount(3);
        return this.page.locator('.cart_item');
    }
}
module.exports = {CartPage};
