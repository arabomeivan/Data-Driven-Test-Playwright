import { Before, After, AfterStep, Status } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
  await this.init();
});

AfterStep(async function (this: CustomWorld, { result }) {
  // Attach screenshot on failure for every step
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");
  }
});

After(async function (this: CustomWorld, { result }) {
  if (result?.status === Status.FAILED) {
    // Attach full page screenshot at scenario level too
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");

    // Attach page HTML for debugging
    const html = await this.page.content();
    await this.attach(html, "text/html");
  }
  await this.teardown();
});
