import { APIRequestContext } from "@playwright/test";

/**
 * SauceDemo API Client
 *
 * saucedemo.com is a frontend-only demo app with no public REST API.
 * These tests validate HTTP-level behaviour (auth redirects, page availability,
 * response codes) using Playwright's request context — demonstrating the
 * API testing layer you would apply to a real backend.
 *
 * In a real project with a REST API (e.g. /api/products, /api/cart, /api/orders)
 * you would replace these with full CRUD assertions against those endpoints.
 */
export class SauceDemoApiClient {
  private baseUrl = "https://www.saucedemo.com";

  constructor(private request: APIRequestContext) {}

  async getHomePage() {
    return this.request.get(`${this.baseUrl}/`);
  }

  async getInventoryPage() {
    return this.request.get(`${this.baseUrl}/inventory.html`);
  }

  async getCartPage() {
    return this.request.get(`${this.baseUrl}/cart.html`);
  }

  async getCheckoutStepOne() {
    return this.request.get(`${this.baseUrl}/checkout-step-one.html`);
  }

  async getCheckoutStepTwo() {
    return this.request.get(`${this.baseUrl}/checkout-step-two.html`);
  }

  async getCheckoutComplete() {
    return this.request.get(`${this.baseUrl}/checkout-complete.html`);
  }

  async postLogin(username: string, password: string) {
    return this.request.post(`${this.baseUrl}/`, {
      form: { user: username, password },
    });
  }
}
