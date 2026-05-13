# SauceDemo — Playwright + Cucumber BDD Test Suite

End-to-end (UI)and API test project covering the full **Buy T-shirt** checkout flow on [saucedemo.com](https://www.saucedemo.com), with optional cloud execution on **Sauce Labs**.

## Stack

| Layer | Tool |
|-------|------|
| Test runner | Playwright |
| BDD framework | Cucumber (cucumber-js) |
| Language | TypeScript |
| Cloud execution | Sauce Labs |
| Reporting | Allure |

---

## Project structure

```
saucedemo-playwright/
├── features/
│   └── buy-tshirt.feature        # Gherkin scenarios
├── src/
│   ├── pages/                    # Page Object Models
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── ProductDetailPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPages.ts
│   ├── steps/
│   │   └── buy-tshirt.steps.ts   # Cucumber step definitions
│   ├── support/
│   │   ├── world.ts              # Cucumber World (Playwright context)
│   │   └── hooks.ts              # Before/After hooks + screenshots
│   └── api/
│       └── saucedemo-client.ts   # HTTP-layer API client
├── tests/
│   └── api/
│       └── checkout-flow.api.spec.ts  # Playwright API tests
├── cucumber.config.ts
├── playwright.config.ts
├── tsconfig.json
├── .env.example
└── package.json
```

---

## Setup

### 1. Install dependencies

```bash
npm install
npx playwright install chromium firefox
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
SAUCE_DEMO_USERNAME=standard_user
SAUCE_DEMO_PASSWORD=secret_sauce

# Only needed for Sauce Labs cloud runs
SAUCE_USERNAME=your_sauce_username
SAUCE_ACCESS_KEY=your_sauce_access_key
SAUCE_LABS=false
```

> Accepted usernames: `standard_user`, `locked_out_user`, `problem_user`,
> `performance_glitch_user`, `error_user`, `visual_user`
> Password for all: `secret_sauce`

---

## Running tests

### UI tests (Cucumber BDD) — local

```bash
npm run test:ui
```

### API tests — local

```bash
npm run test:api
```

### All tests

```bash
npm run test:all
```

### Run on Sauce Labs cloud

```bash
npm run test:sauce
# or
SAUCE_LABS=true npm run test:ui
```

---

## Sauce Labs setup

1. Create a free account at [saucelabs.com](https://saucelabs.com)
2. Go to **Account > User Settings** to get your `SAUCE_USERNAME` and `SAUCE_ACCESS_KEY`
3. Add them to `.env`
4. Set `SAUCE_LABS=true`

The config runs tests across **Chrome**, **Firefox**, and **Safari** on Sauce Labs infrastructure.

---

## Reporting

```bash
npm run report
```

Allure report opens in your browser showing:
- Step-by-step scenario breakdown
- Screenshots on failure
- Test duration and pass/fail stats

---

## Test scenarios covered

### Gherkin — `buy-tshirt.feature`

| Scenario | Tags |
|----------|------|
| Successfully purchase a Sauce Labs T-shirt (happy path) | `@smoke @happy-path` |
| Purchase T-shirt with different accepted usernames | `@cross-browser` |

### Steps covered per the test case spec

| # | Step | Verification |
|---|------|-------------|
| 1 | Navigate in incognito mode | Fresh browser context, no stored state |
| 2 | Enter valid credentials | Login form filled |
| 3 | Login successful | Redirected to `/inventory.html` |
| 4 | Select T-shirt by name | Product clicked |
| 5 | T-shirt detail page shown | URL matches `/inventory-item` |
| 6 | Click Add to Cart | Button clicked |
| 7 | T-shirt added to cart | "Remove" button visible, badge = 1 |
| 8 | Navigate to cart | Cart icon clicked |
| 9 | Cart page displayed | URL = `/cart.html` |
| 10 | T-shirt listed with correct details | Name, price, quantity asserted |
| 11 | Click Checkout | Button clicked |
| 12 | Checkout info page shown | URL = `/checkout-step-one.html` |
| 13 | Enter checkout info | Name, postal code filled |
| 14 | Click Continue | Proceeds to overview |
| 15 | Order summary shown | Item name + total verified |
| 16 | Click Finish | Order placed |
| 17 | Confirmation page shown | "Thank you for your order" asserted |
| 18 | Logout | Burger menu → logout |
| 19 | Redirected to login page | URL = `/` |

### API tests — `checkout-flow.api.spec.ts`

- All checkout flow pages return HTTP 200
- Login page HTML contains correct form elements
- Inventory page HTML contains product data
- Content-type headers are valid
