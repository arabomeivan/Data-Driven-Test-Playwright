import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import {
  Browser,
  BrowserContext,
  Page,
  chromium,
  firefox,
  webkit,
} from "playwright";

export interface WorldParameters {
  useSauceLabs: boolean;
  sauceUsername: string;
  sauceAccessKey: string;
}

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  params: WorldParameters;

  constructor(options: IWorldOptions) {
    super(options);
    this.params = options.parameters as WorldParameters;
  }

  async init(): Promise<void> {
    if (this.params.useSauceLabs) {
      await this.initSauceLabs();
    } else {
      await this.initLocal();
    }
  }

  private async initLocal(): Promise<void> {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext({
      // Simulate incognito: no stored state
      storageState: undefined,
    });
    this.page = await this.context.newPage();
  }

  private async initSauceLabs(): Promise<void> {
    // Sauce Labs WebDriver endpoint for Playwright
    const wsEndpoint = `wss://ondemand.eu-central-1.saucelabs.com/playwright/${this.params.sauceUsername}:${this.params.sauceAccessKey}`;
    this.browser = await chromium.connect(wsEndpoint);
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async teardown(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);
