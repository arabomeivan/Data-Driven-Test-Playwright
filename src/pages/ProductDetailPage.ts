import { Page, expect } from "@playwright/test";

export class ProductDetailPage {
  constructor(private page: Page) {}

  async verifyDetailPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory-item/);
    await expect(
      this.page.locator('[data-test="inventory-item-name"]')
    ).toBeVisible();
  }

  async getProductName(): Promise<string> {
    return (
      (await this.page
        .locator('[data-test="inventory-item-name"]')
        .textContent()) ?? ""
    );
  }

  async getProductPrice(): Promise<string> {
    return (
      (await this.page
        .locator('[data-test="inventory-item-price"]')
        .textContent()) ?? ""
    );
  }

  async getProductDescription(): Promise<string> {
    return (
      (await this.page
        .locator('[data-test="inventory-item-desc"]')
        .textContent()) ?? ""
    );
  }

  async addToCart(): Promise<void> {
    await this.page.click('[data-test="add-to-cart"]');
  }

  async verifyAddedToCart(): Promise<void> {
    // After adding, button text changes to "Remove"
    await expect(this.page.locator('[data-test="remove"]')).toBeVisible();
  }

  async getCartBadgeCount(): Promise<string | null> {
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    if (await badge.isVisible()) return badge.textContent();
    return null;
  }
}
