import { preview } from "vite";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const app = await preview({
  build: { outDir: "site" },
  preview: { host: "127.0.0.1", port: 0 },
});
const executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch({ executablePath });
try {
  for (const width of [375, 1280]) {
    const p = await browser.newPage({ viewport: { width, height: 940 } });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(app.resolvedUrls.local[0]);
    await p.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
    const get = (role, name) => p.getByRole(role, { name, exact: true });
    for (const theme of ["Dark", "Light"]) {
      await p.getByText(theme, { exact: true }).click();
      assert.equal(
        await p.locator(".site").getAttribute("data-theme"),
        theme.toLowerCase(),
      );
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (process.env.PREVIEW)
        await p.screenshot({
          path: "/tmp/" + theme + width + ".png",
          fullPage: true,
        });
      const violations = await p.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      );
      assert.deepEqual(violations, []);
      const trigger = get("button", "Open dialog");
      await trigger.focus();
      await p.keyboard.press("Enter");
      await get("dialog", "Feed details").waitFor();
      await p.keyboard.press("Escape");
      await p.locator("dialog").waitFor({ state: "hidden" });
      assert(await trigger.evaluate((el) => el === document.activeElement));
      await get("radio", "1D").focus();
      await p.keyboard.press("ArrowRight");
      assert(await get("radio", "1W").isChecked());
      await p.getByText("1D", { exact: true }).click();
      const toggle = get("switch", "Show depth");
      await toggle.click();
      assert.equal(await get("columnheader", "Depth").count(), 0);
      await toggle.click();
      await get("combobox", "Featured asset").selectOption("ETH");
      await p.getByText("ETH / USD").waitFor();
      const field = get("textbox", "View name");
      await field.fill("");
      assert(await get("button", "Save view").isDisabled());
      assert.equal(await field.getAttribute("aria-invalid"), "true");
      await field.fill("Example");
      await get("button", "Save view").click();
      await p.getByText(/Saved “Example”/).waitFor();
      await get("button", "Reset").click();
      assert.deepEqual(errors, []);
      console.log(width, theme, "passed");
    }
    await p.close();
  }
} finally {
  await browser.close();
  app.httpServer.close();
}
