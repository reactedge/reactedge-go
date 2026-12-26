import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import test from "node:test";
import next from "next";
import { chromium } from "playwright";

test("the shared layout gates GTM through rejection, acceptance, reload and withdrawal", async (t) => {
  const app = next({ dev: false });
  await app.prepare();
  const server = createServer(app.getRequestHandler()).listen(0, "127.0.0.1");
  t.after(async () => {
    server.close();
    await app.close();
  });
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  t.after(() => browser.close());

  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.goto(origin + "/privacy");
  assert.ok(await staticPage.locator("#cookies").isVisible());
  await staticPage.close();

  for (const width of [375, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    page.setDefaultTimeout(5000);
    const requests = [];
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      requests.push(url.searchParams.get("id"));
      return route.fulfill({ contentType: "application/javascript", body: "/* mock */" });
    });
    const button = (name) => page.getByRole("button", { name });
    const settings = button("Cookie settings");
    const reject = button("Reject analytics");
    await page.goto(origin, { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Privacy policy" }).click();
    await page.waitForURL(origin + "/privacy#cookies");
    await reject.waitFor();
    assert.equal(await page.locator(".cookie-consent").count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await reject.click();
    await settings.waitFor();
    await page.reload();
    await settings.click();
    assert.deepEqual(requests, []);

    const loaded = page.waitForRequest("**/gtm.js?**");
    await button("Accept analytics").click();
    await loaded;
    await settings.waitFor();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("test:choice")).choice), "accepted");
    await page.goto(origin, { waitUntil: "networkidle" });
    await settings.click();
    assert.deepEqual(requests, ["GTM-TEST123", "GTM-TEST123"]);
    await Promise.all([page.waitForEvent("load"), reject.click()]);
    await settings.waitFor();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("test:choice")).choice), "rejected");
    assert.equal(requests.length, 2);
    assert.deepEqual(errors, []);
    await page.close();
  }
});
