import { Page, expect } from "@playwright/test";

export class LoginPage {
  readonly url = "https://www.saucedemo.com/";

  constructor(private page: Page) {}

  async navigate(): Promise<void> {
    await this.page.goto(this.url);
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill('[data-test="username"]', username);
    await this.page.fill('[data-test="password"]', password);
    await this.page.click('[data-test="login-button"]');
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.page.locator('[data-test="login-button"]')).toBeVisible();
  }

  async getErrorMessage(): Promise<string | null> {
    const el = this.page.locator('[data-test="error"]');
    if (await el.isVisible()) return el.textContent();
    return null;
  }
}
