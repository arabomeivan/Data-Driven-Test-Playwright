import { Given, When, Then, DataTable} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import * as dotenv from "dotenv";
import { CustomWorld } from "../support/world";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { ProductDetailPage } from "../pages/ProductDetailPage";
import { CartPage } from "../pages/CartPage"; 
import {
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutConfirmationPage,
} from "../pages/CheckoutPages";

dotenv.config();

const USERNAME = process.env.SAUCE_DEMO_USERNAME ?? "standard_user";
const PASSWORD = process.env.SAUCE_DEMO_PASSWORD ?? "secret_sauce";


Given(
  "I navigate to the Sauce Labs Sample Application in incognito mode",
  async function (this: CustomWorld) {
    // context is already created fresh per scenario (no stored state = incognito)
    const loginPage = new LoginPage(this.page);
    await loginPage.navigate();
  }
);

Given(
  "I enter valid credentials to log in",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(USERNAME, PASSWORD);
  }
);

Then(
  "I should be redirected to the products page",
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);
    await productsPage.verifyProductsPage();
  }
);

// ─── Product selection ────────────────────────────────────────────────────────

When(
  "I select the {string} by clicking its name",
  async function (this: CustomWorld, productName: string) {
    const productsPage = new ProductsPage(this.page);
    await productsPage.selectProductByName(productName);
  }
);

Then(
  "the T-shirt details page should be displayed",
  async function (this: CustomWorld) {
    const detailPage = new ProductDetailPage(this.page);
    await detailPage.verifyDetailPage();
  }
);

Then(
  "the product name should be {string}",
  async function (this: CustomWorld, expectedName: string) {
    const detailPage = new ProductDetailPage(this.page);
    const name = await detailPage.getProductName();
    expect(name).toBe(expectedName);
  }
);

// ─── Add to cart ─────────────────────────────────────────────────────────────

When(
  "I click the {string} button",
  async function (this: CustomWorld, buttonText: string) {
    switch (buttonText) {
      case "Add to Cart": {
        const detailPage = new ProductDetailPage(this.page);
        await detailPage.addToCart();
        break;
      }
      case "Checkout": {
        const cartPage = new CartPage(this.page);
        await cartPage.clickCheckout();
        break;
      }
      case "Continue": {
        const infoPage = new CheckoutInfoPage(this.page);
        await infoPage.clickContinue();
        break;
      }
      case "Finish": {
        const overviewPage = new CheckoutOverviewPage(this.page);
        await overviewPage.clickFinish();
        break;
      }
      default:
        await this.page.click(`text="${buttonText}"`);
    }
  }
);

Then(
  "the T-shirt should be added to the cart",
  async function (this: CustomWorld) {
    const detailPage = new ProductDetailPage(this.page);
    await detailPage.verifyAddedToCart();
  }
);

Then(
  "the cart badge should show {string} item",
  async function (this: CustomWorld, count: string) {
    const badge = await this.page
      .locator('[data-test="shopping-cart-badge"]')
      .textContent();
    expect(badge).toBe(count);
  }
);

// ─── Cart ─────────────────────────────────────────────────────────────────────

When("I navigate to the cart", async function (this: CustomWorld) {
  await this.page.click('[data-test="shopping-cart-link"]');
});

Then("the cart page should be displayed", async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.verifyCartPage();
});

Then(
  "the cart should contain {string} with the correct details",
  async function (this: CustomWorld, itemName: string) {
    const cartPage = new CartPage(this.page);
    await cartPage.verifyItemInCart(itemName);
    const items = await cartPage.getCartItems();
    const item = items.find((i) => i.name === itemName);
    expect(item).toBeDefined();
    expect(item?.quantity).toBe("1");
    expect(item?.price).toBeTruthy();
  }
);

// ─── Checkout ─────────────────────────────────────────────────────────────────

Then(
  "the checkout information page should be displayed",
  async function (this: CustomWorld) {
    const infoPage = new CheckoutInfoPage(this.page);
    await infoPage.verifyCheckoutInfoPage();
  }
);

When(
  "I enter the checkout information",
  async function (this: CustomWorld, dataTable: DataTable) {
    const [row] = dataTable.hashes();
    const infoPage = new CheckoutInfoPage(this.page);
    await infoPage.fillCheckoutInfo({
      firstName: row.firstName,
      lastName: row.lastName,
      postalCode: row.postalCode,
    });
  }
);

Then(
  "the order summary page should be displayed",
  async function (this: CustomWorld) {
    const overviewPage = new CheckoutOverviewPage(this.page);
    await overviewPage.verifyOverviewPage();
  }
);

Then(
  "the order summary should include {string}",
  async function (this: CustomWorld, itemName: string) {
    const overviewPage = new CheckoutOverviewPage(this.page);
    await overviewPage.verifyItemInSummary(itemName);
  }
);

Then(
  "the total amount should be calculated correctly",
  async function (this: CustomWorld) {
    const overviewPage = new CheckoutOverviewPage(this.page);
    await overviewPage.verifyTotalCalculation();
  }
);

// ─── Confirmation ─────────────────────────────────────────────────────────────

Then(
  "the order confirmation page should be displayed",
  async function (this: CustomWorld) {
    const confirmationPage = new CheckoutConfirmationPage(this.page);
    await confirmationPage.verifyConfirmationPage();
  }
);

Then(
  "I should see a successful purchase confirmation",
  async function (this: CustomWorld) {
    const confirmationPage = new CheckoutConfirmationPage(this.page);
    await confirmationPage.verifySuccessfulPurchase();
  }
);

// ─── Logout ───────────────────────────────────────────────────────────────────

When(
  "I logout from the application",
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);
    await productsPage.logout();
  }
);

Then(
  "I should be redirected to the login page",
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    await loginPage.verifyLoginPage();
  }
);

// ─── Outline steps ────────────────────────────────────────────────────────────

Given(
  "I am logged in as {string}",
  async function (this: CustomWorld, username: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.navigate();
    await loginPage.login(username, PASSWORD);
    const productsPage = new ProductsPage(this.page);
    await productsPage.verifyProductsPage();
  }
);

When(
  "I add {string} to the cart",
  async function (this: CustomWorld, productName: string) {
    const productsPage = new ProductsPage(this.page);
    await productsPage.addProductToCartFromListing(productName);
    await productsPage.navigateToCart();
  }
);

When(
  "I complete the checkout with first name {string} last name {string} and postal code {string}",
  async function (
    this: CustomWorld,
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    const cartPage = new CartPage(this.page);
    await cartPage.clickCheckout();

    const infoPage = new CheckoutInfoPage(this.page);
    await infoPage.fillCheckoutInfo({ firstName, lastName, postalCode });
    await infoPage.clickContinue();

    const overviewPage = new CheckoutOverviewPage(this.page);
    await overviewPage.verifyOverviewPage();
    await overviewPage.clickFinish();
  }
);
