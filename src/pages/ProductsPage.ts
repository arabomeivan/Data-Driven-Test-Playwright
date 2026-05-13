import { Page, expect } from "@playwright/test";

export class ProductsPage {
  readonly url = "https://www.saucedemo.com/inventory.html";

  constructor(private page: Page) {}

  async verifyProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(
      this.page.locator('[data-test="inventory-container"]')
    ).toBeVisible();
  }

  async selectProductByName(name: string): Promise<void> {
    await this.page.click(`text="${name}"`);
  }

  async selectProductByImage(name: string): Promise<void> {
    // Click the product image by finding the nearest img to the product name
    const productItem = this.page.locator(".inventory_item", {
      has: this.page.locator(`text="${name}"`),
    });
    await productItem.locator("img").click();
  }

  async addProductToCartFromListing(name: string): Promise<void> {
    const productItem = this.page.locator(".inventory_item", {
      has: this.page.locator(`text="${name}"`),
    });
    await productItem.locator('[class*="btn_inventory"]').click();
  }

  async getCartBadgeCount(): Promise<string | null> {
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    if (await badge.isVisible()) return badge.textContent();
    return null;
  }

  async navigateToCart(): Promise<void> {
    await this.page.click('[data-test="shopping-cart-link"]');
  }

  async openMenu(): Promise<void> {
    await this.page.click("#react-burger-menu-btn");
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.page.click('[data-test="logout-sidebar-link"]');
  }
}
