import { test, expect } from "@playwright/test";
import { SauceDemoApiClient } from "../../src/api/saucedemo-client";

/**
 * API / HTTP layer tests for SauceDemo
 *
 * These tests validate:
 * - HTTP response codes for all checkout flow pages
 * - Page availability and content-type headers
 * - That protected routes return the app (since saucedemo.com
 *   uses client-side auth — no server-side redirect)
 *
 * For a project with a real REST API, you'd extend this with:
 * - POST /api/auth  → 200 with JWT
 * - GET  /api/products → 200 with product array
 * - POST /api/cart → 201 created
 * - POST /api/orders → 201 with order ID
 */

test.describe("API: SauceDemo page availability", () => {
  let client: SauceDemoApiClient;

  test.beforeEach(async ({ request }) => {
    client = new SauceDemoApiClient(request);
  });

  test("GET / — login page returns 200", async () => {
    const response = await client.getHomePage();
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/html");
  });

  test("GET /inventory.html — products page is reachable", async () => {
    const response = await client.getInventoryPage();
    // Returns 200 (client-side auth guards the UI, not HTTP layer)
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain("swag-labs");
  });

  test("GET /cart.html — cart page is reachable", async () => {
    const response = await client.getCartPage();
    expect(response.status()).toBe(200);
  });

  test("GET /checkout-step-one.html — checkout info page is reachable", async () => {
    const response = await client.getCheckoutStepOne();
    expect(response.status()).toBe(200);
  });

  test("GET /checkout-step-two.html — checkout overview page is reachable", async () => {
    const response = await client.getCheckoutStepTwo();
    expect(response.status()).toBe(200);
  });

  test("GET /checkout-complete.html — confirmation page is reachable", async () => {
    const response = await client.getCheckoutComplete();
    expect(response.status()).toBe(200);
  });
});

test.describe("API: Response headers & content", () => {
  let client: SauceDemoApiClient;

  test.beforeEach(async ({ request }) => {
    client = new SauceDemoApiClient(request);
  });

  test("Home page returns HTML content-type", async () => {
    const response = await client.getHomePage();
    const contentType = response.headers()["content-type"] ?? "";
    expect(contentType).toMatch(/text\/html/);
  });

  test("Home page HTML includes login form elements", async () => {
    const response = await client.getHomePage();
    const body = await response.text();
    expect(body).toContain('data-test="username"');
    expect(body).toContain('data-test="password"');
    expect(body).toContain('data-test="login-button"');
  });

  test("Inventory page HTML includes product data", async () => {
    const response = await client.getInventoryPage();
    const body = await response.text();
    // Validate product inventory is present in source
    expect(body).toContain("inventory_item");
  });
});

test.describe("API: Full checkout flow via request context", () => {
  /**
   * This test simulates the checkout flow entirely at HTTP level
   * by verifying each endpoint returns a valid 200 response.
   * In a real REST API project this would assert JSON payloads.
   */
  test("All checkout flow endpoints return 200", async ({ request }) => {
    const client = new SauceDemoApiClient(request);

    const steps: Array<{ name: string; fn: () => Promise<any> }> = [
      { name: "Login page", fn: () => client.getHomePage() },
      { name: "Products page", fn: () => client.getInventoryPage() },
      { name: "Cart page", fn: () => client.getCartPage() },
      {
        name: "Checkout step 1",
        fn: () => client.getCheckoutStepOne(),
      },
      {
        name: "Checkout step 2",
        fn: () => client.getCheckoutStepTwo(),
      },
      {
        name: "Order confirmation",
        fn: () => client.getCheckoutComplete(),
      },
    ];

    for (const step of steps) {
      const response = await step.fn();
      expect(
        response.status(),
        `${step.name} should return 200`
      ).toBe(200);
    }
  });
});
