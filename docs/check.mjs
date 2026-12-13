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
      const themeSwitch = get("switch", "Dark mode");
      if (theme === "Light") await themeSwitch.click();
      assert.equal(await themeSwitch.isChecked(), theme === "Dark");
      await p.waitForTimeout(300);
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
          fullPage: false,
        });
      const violations = await p.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      );
      assert.deepEqual(violations, []);
      const first = p.locator("#button");
      await first.getByRole("button", { name: "Primary" }).click();
      await first.getByText("Primary clicked").waitFor();
      await first.getByRole("button", { name: "Code", exact: true }).click();
      assert.match(
        await first.locator(".frame").first().innerText(),
        /export function ButtonDemo/,
      );
      await first.getByRole("button", { name: "Preview", exact: true }).click();
      await first.getByText("Primary clicked").waitFor();
      const menu = get("button", "Toggle sidebar");
      if (width === 375) await menu.click();
      assert.equal(await p.locator("nav a").count(), 19);
      await get("textbox", "Search documentation").fill("sel");
      assert.equal(await p.locator("nav a").count(), 1);
      await get("link", "Select").click();
      await p.waitForURL("**/#select");
      const combo = get("combobox", "Email frequency");
      await p.locator("main:not([inert])").waitFor();
      await combo.focus();
      await p.keyboard.press("Enter");
      await p.keyboard.press("ArrowDown");
      await p.keyboard.press("Enter");
      assert.equal(await combo.innerText(), "Monthly");
      await p.keyboard.press("Home");
      await p.keyboard.press("Escape");
      assert.equal(await combo.innerText(), "Monthly");
      await p
        .locator("#select")
        .getByRole("button", { name: "Reset preview" })
        .click();
      assert.equal(await combo.innerText(), "Weekly");
      const trigger = get("button", "Open dialog");
      await trigger.focus();
      await p.keyboard.press("Enter");
      await get("dialog", "Export ready").waitFor();
      await p.keyboard.press("Escape");
      await p.locator("#dialog dialog").waitFor({ state: "hidden" });
      assert(await trigger.evaluate((el) => el === document.activeElement));
      const launch = get("button", "Open modal");
      const modal = get("dialog", "Rename workspace");
      const name = get("textbox", "Workspace name");
      await launch.click();
      await modal.waitFor();
      assert(await modal.evaluate((el) => el.contains(document.activeElement)));
      const close = modal.getByRole("button", { name: "Close" });
      await close.hover();
      await close.evaluate((button) => {
        const box = button.getBoundingClientRect();
        const icon = button.querySelector("svg").getBoundingClientRect();
        for (const [axis, size] of [
          ["x", "width"],
          ["y", "height"],
        ]) {
          const offset =
            icon[axis] + icon[size] / 2 - box[axis] - box[size] / 2;
          if (Math.abs(offset) > 0.5)
            throw Error("Off-centre close icon on " + axis);
        }
      });
      await name.fill("Discard this");
      await p.keyboard.press("Escape");
      await modal.waitFor({ state: "hidden" });
      assert(await launch.evaluate((el) => el === document.activeElement));
      await launch.click();
      assert.equal(await name.inputValue(), "My workspace");
      await name.fill(" ");
      assert(await get("button", "Save changes").isDisabled());
      await name.fill("Studio");
      await get("button", "Save changes").click();
      await modal.waitFor({ state: "hidden" });
      await p.getByText("Studio", { exact: true }).waitFor();
      await get("radio", "Day").focus();
      await p.keyboard.press("ArrowRight");
      assert(
        await p
          .locator("#segmented-control")
          .getByRole("radio", { name: "Week" })
          .isChecked(),
      );
      const toggle = get("switch", "Push notifications");
      await toggle.click();
      assert.equal(await toggle.isChecked(), false);
      const field = get("textbox", "Display name");
      await field.fill("a".repeat(25));
      assert.equal(await field.getAttribute("aria-invalid"), "true");
      for (const name of ["Introduction", "Colours", "Tokens"]) {
        if (width === 375) await menu.click();
        await get("link", name).click();
        await get("heading", name).waitFor();
        if (name === "Colours") {
          assert.equal(await p.locator(".swatch").count(), 23);
          const swatch = p.locator(".swatch span").first();
          const initial = await swatch.innerText();
          await themeSwitch.focus();
          await p.keyboard.press("Space");
          await p.waitForTimeout(300);
          assert.notEqual(await swatch.innerText(), initial);
          await themeSwitch.click();
        }
      }
      if (width === 375) await menu.click();
      await get("link", "Button").click();
      await p.locator("#button").waitFor();
      assert.deepEqual(errors, []);
      console.log(width, theme, "passed");
    }
    await p.close();
  }
} finally {
  await browser.close();
  app.httpServer.close();
}
