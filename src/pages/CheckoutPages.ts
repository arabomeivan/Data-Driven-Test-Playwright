import { Page, expect } from "@playwright/test";

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutInfoPage {
  readonly url = "https://www.saucedemo.com/checkout-step-one.html";

  constructor(private page: Page) {}

  async verifyCheckoutInfoPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(
      this.page.locator('[data-test="checkout-info-container"]')
    ).toBeVisible();
  }

  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.page.fill('[data-test="firstName"]', info.firstName);
    await this.page.fill('[data-test="lastName"]', info.lastName);
    await this.page.fill('[data-test="postalCode"]', info.postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.page.click('[data-test="continue"]');
  }

  async getErrorMessage(): Promise<string | null> {
    const el = this.page.locator('[data-test="error"]');
    if (await el.isVisible()) return el.textContent();
    return null;
  }
}

export class CheckoutOverviewPage {
  readonly url = "https://www.saucedemo.com/checkout-step-two.html";

  constructor(private page: Page) {}

  async verifyOverviewPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(
      this.page.locator('[data-test="checkout-summary-container"]')
    ).toBeVisible();
  }

  async getOrderItems(): Promise<string[]> {
    const names = await this.page
      .locator('[data-test="inventory-item-name"]')
      .allTextContents();
    return names;
  }

  async getItemTotal(): Promise<string> {
    return (
      (await this.page
        .locator('[data-test="subtotal-label"]')
        .textContent()) ?? ""
    );
  }

  async getTax(): Promise<string> {
    return (
      (await this.page.locator('[data-test="tax-label"]').textContent()) ?? ""
    );
  }

  async getTotalAmount(): Promise<string> {
    return (
      (await this.page.locator('[data-test="total-label"]').textContent()) ?? ""
    );
  }

  async verifyTotalCalculation(): Promise<void> {
    const itemTotalText = await this.getItemTotal();
    const taxText = await this.getTax();
    const totalText = await this.getTotalAmount();

    const itemTotal = parseFloat(itemTotalText.replace(/[^0-9.]/g, ""));
    const tax = parseFloat(taxText.replace(/[^0-9.]/g, ""));
    const total = parseFloat(totalText.replace(/[^0-9.]/g, ""));

    const expectedTotal = parseFloat((itemTotal + tax).toFixed(2));
    expect(total).toBeCloseTo(expectedTotal, 2);
  }

  async verifyItemInSummary(itemName: string): Promise<void> {
    const item = this.page.locator('[data-test="inventory-item-name"]', {
      hasText: itemName,
    });
    await expect(item).toBeVisible();
  }

  async clickFinish(): Promise<void> {
    await this.page.click('[data-test="finish"]');
  }

  async clickCancel(): Promise<void> {
    await this.page.click('[data-test="cancel"]');
  }
}

export class CheckoutConfirmationPage {
  readonly url = "https://www.saucedemo.com/checkout-complete.html";

  constructor(private page: Page) {}

  async verifyConfirmationPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(
      this.page.locator('[data-test="checkout-complete-container"]')
    ).toBeVisible();
  }

  async getConfirmationHeader(): Promise<string> {
    return (
      (await this.page
        .locator('[data-test="complete-header"]')
        .textContent()) ?? ""
    );
  }

  async getConfirmationText(): Promise<string> {
    return (
      (await this.page.locator('[data-test="complete-text"]').textContent()) ??
      ""
    );
  }

  async verifySuccessfulPurchase(): Promise<void> {
    const header = await this.getConfirmationHeader();
    expect(header).toContain("Thank you for your order");
    await expect(this.page.locator('[data-test="pony-express"]')).toBeVisible();
  }
}
