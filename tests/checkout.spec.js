import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/login-page';
import { InventoryPage } from '../page-objects/inventory-page';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  var loginPage = new LoginPage(page);

  var inventoryPage = await loginPage.login('standard_user', 'secret_sauce');


  // Add Items To Cart
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');

  // Navigate to Shopping Cart Page
  var shoppingCart = await inventoryPage.navToShoppingCart();
  
  // Verify Cart
  expect(shoppingCart.getCartItems()).toHaveCount(3);

});