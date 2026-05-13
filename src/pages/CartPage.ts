import { Page, expect } from "@playwright/test";

export interface CartItem {
  name: string;
  description: string;
  price: string;
  quantity: string;
}

export class CartPage {
  readonly url = "https://www.saucedemo.com/cart.html";

  constructor(private page: Page) {}

  async verifyCartPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(
      this.page.locator('[data-test="cart-contents-container"]')
    ).toBeVisible();
  }

  async getCartItems(): Promise<CartItem[]> {
    const items = await this.page.locator(".cart_item").all();
    const result: CartItem[] = [];

    for (const item of items) {
      result.push({
        name:
          (await item
            .locator('[data-test="inventory-item-name"]')
            .textContent()) ?? "",
        description:
          (await item
            .locator('[data-test="inventory-item-desc"]')
            .textContent()) ?? "",
        price:
          (await item
            .locator('[data-test="inventory-item-price"]')
            .textContent()) ?? "",
        quantity:
          (await item.locator('[data-test="item-quantity"]').textContent()) ??
          "",
      });
    }

    return result;
  }

  async verifyItemInCart(itemName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item-name"]', {
      hasText: itemName,
    });
    await expect(item).toBeVisible();
  }

  async verifyItemDetails(
    itemName: string,
    expectedPrice: string
  ): Promise<void> {
    const cartItem = this.page.locator(".cart_item", {
      has: this.page.locator(`text="${itemName}"`),
    });
    await expect(cartItem).toBeVisible();
    const price = cartItem.locator('[data-test="inventory-item-price"]');
    await expect(price).toHaveText(expectedPrice);
  }

  async clickCheckout(): Promise<void> {
    await this.page.click('[data-test="checkout"]');
  }

  async continueShopping(): Promise<void> {
    await this.page.click('[data-test="continue-shopping"]');
  }
}
