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
    const context = await browser.newContext({
      viewport: { width, height: 940 },
    });
    const p = await context.newPage();
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(app.resolvedUrls.local[0]);
    await p.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
    const get = (role, name) => p.getByRole(role, { name, exact: true });
    for (const theme of ["Dark", "Light"]) {
      const menu = get("button", "Toggle sidebar");
      if (width === 375) {
        assert.equal(await p.locator("header .sm-theme").count(), 0);
        await menu.click();
        const footer = p.locator("aside .appearance");
        await footer.waitFor();
        const before = await footer.boundingBox();
        await p.locator("aside nav").evaluate((nav) => {
          nav.scrollTop = nav.scrollHeight;
        });
        assert.deepEqual(await footer.boundingBox(), before);
      }
      assert.equal(await p.locator("aside nav a path:not([d])").count(), 0);
      const themeSwitch = get("switch", "Dark mode");
      if (theme === "Light") {
        // Let navigation and hover feedback finish before measuring the palette.
        await themeSwitch.hover();
        await p.waitForTimeout(300);
        await p.evaluate(() => {
          window.paletteTransitions = [];
          document.addEventListener("transitionrun", (event) => {
            if (event.propertyName.endsWith("color"))
              window.paletteTransitions.push([
                event.target.tagName,
                event.target.className,
                event.propertyName,
              ]);
          });
        });
        await themeSwitch.click();
        await p.locator('.site[data-theme="light"]').waitFor();
        await p.evaluate(
          () =>
            new Promise((resolve) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            ),
        );
        assert.deepEqual(await p.evaluate(() => window.paletteTransitions), []);
      }
      assert.equal(await themeSwitch.isChecked(), theme === "Dark");
      if (width === 375) await menu.click();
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
      const themeDemo = get("switch", "Preview dark mode");
      const stage = await p.locator("#theme-switch .stage").boundingBox();
      const themeBox = await themeDemo.boundingBox();
      assert(Math.abs(themeBox.x + themeBox.width / 2 - stage.x - stage.width / 2) < 1);
      await themeDemo.click();
      assert.equal(await themeDemo.isChecked(), true);
      await themeDemo.click();
      assert.equal(
        await get("link", "Explore cards").getAttribute("href"),
        "#card",
      );
      const url = p.url();
      async function checkPreviewLink(link) {
        await link.click();
        const feedback = p.locator(".preview-feedback");
        await feedback.waitFor();
        assert.equal(p.url(), url);
        await feedback.getByRole("button").click();
      }
      for (const link of await p.locator(".stage a").all()) {
        await checkPreviewLink(link);
      }
      const hint = get("button", "Download copy");
      await hint.hover();
      const tooltip = p.getByRole("tooltip");
      await tooltip.waitFor();
      assert.equal(
        await hint.getAttribute("aria-describedby"),
        await tooltip.getAttribute("id"),
      );
      await p.keyboard.press("Escape");
      await tooltip.waitFor({ state: "hidden" });
      await p.mouse.move(1, 1);
      await hint.focus();
      await p.keyboard.press("Shift+Tab");
      await p.keyboard.press("Tab");
      await tooltip.waitFor();
      await p.keyboard.press("Escape");
      const sharing = get("button", "Who can view?");
      await sharing.click();
      const panel = get("dialog", "Sharing details");
      await panel.waitFor();
      await panel.getByRole("link").click();
      await p.locator(".preview-feedback").waitFor();
      assert.equal(p.url(), url);
      const box = await panel.boundingBox();
      assert(box.x >= 0 && box.x + box.width <= width);
      await p.keyboard.press("Escape");
      await panel.waitFor({ state: "hidden" });
      assert(await sharing.evaluate((el) => el === document.activeElement));
      await p.locator(".preview-feedback button").click();
      await get("button", "Save preferences").click();
      await get("button", "Dismiss notification").click();
      await get("button", "Save first item").click();
      await get("button", "Clear saved items").click();
      await first.getByRole("button", { name: "Primary" }).click();
      await first.getByText("Primary clicked").waitFor();
      await first.getByRole("button", { name: "Code", exact: true }).click();
      assert.match(
        await first.locator(".frame").first().innerText(),
        /export function ButtonDemo/,
      );
      await first.getByRole("button", { name: "Preview", exact: true }).click();
      await first.getByText("Primary clicked").waitFor();
      // Playground state and generated code reset together.
      const play = first.locator(".playground");
      await play.locator("summary").click();
      await play.getByLabel("Variant").selectOption("secondary");
      await play.getByLabel("Size").selectOption("large");
      await play.getByRole("switch", { name: "Loading" }).click();
      const example = play.getByRole("button", { name: "Save changes" });
      assert(await example.isDisabled());
      assert.equal(await example.getAttribute("aria-busy"), "true");
      assert.match(
        await play.locator("pre").innerText(),
        /variant="secondary" size="large" loading/,
      );
      await first.getByRole("button", { name: "Reset preview" }).click();
      assert.equal(await play.getAttribute("open"), null);
      if (width === 375) await menu.click();
      assert.equal(await p.locator("aside nav a").count(), 38);
      await get("textbox", "Search documentation").fill("sel");
      assert.equal(await p.locator("aside nav a").count(), 1);
      await p.keyboard.press("ArrowDown");
      assert(
        await get("link", "Select").evaluate(
          (el) => el === document.activeElement,
        ),
      );
      await p.keyboard.press("Enter");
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
      const area = get("textbox", "Feedback");
      await area.fill("a".repeat(121));
      assert.equal(await area.getAttribute("aria-invalid"), "true");
      await area.fill("Okay");
      assert.equal(await area.getAttribute("aria-invalid"), null);
      await get("radio", "Once a week").press("ArrowLeft");
      assert(await get("radio", "Every morning").isChecked());
      const slider = get("slider", "Volume");
      await slider.press("ArrowRight");
      assert.equal(await slider.getAttribute("aria-valuetext"), "70%");
      await get("textbox", "Public name").fill("Jess");
      await get("tab", "Profile").press("ArrowLeft");
      assert.equal(
        await get("tab", "Alerts").getAttribute("aria-selected"),
        "true",
      );
      await get("tab", "Alerts").press("Home");
      assert.equal(await get("textbox", "Public name").inputValue(), "Jess");
      assert(await get("button", "Previous page").isDisabled());
      await get("button", "Next page").click();
      await get("button", "Next page").click();
      assert(await get("button", "Next page").isDisabled());
      assert.equal(
        await p.locator(".sm-crumbs [aria-current]").innerText(),
        "Breadcrumbs",
      );
      await get("button", "Upload next").click();
      assert.equal(
        await p.locator("#progress progress").getAttribute("value"),
        "3",
      );
      await get("button", "Show content").click();
      await p
        .locator("#skeleton")
        .getByRole("img", { name: "Alex Morgan" })
        .waitFor();
      await get("button", "Show placeholder").click();
      assert.equal(
        await p.locator("#avatar .sm-avatar").first().innerText(),
        "SL",
      );
      assert.equal(
        await p.locator("#divider [role=separator]").innerText(),
        "or",
      );
      await p.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(
        await p
          .locator(".sm-skeleton")
          .first()
          .evaluate((el) => getComputedStyle(el, "::before").animationName),
        "none",
      );
      assert.equal(
        await p
          .locator(".sm-tabs [role=tab]")
          .first()
          .evaluate((el) => getComputedStyle(el).transitionDuration),
        "0s",
      );
      await p.emulateMedia({ reducedMotion: "no-preference" });
      for (const name of ["Introduction", "Colours", "Tokens", "Motion"]) {
        if (width === 375) await menu.click();
        await p
          .locator("aside")
          .getByRole("link", { name, exact: true })
          .click();
        await get("heading", name).waitFor();
        if (name === "Colours") {
          assert.equal(await p.locator(".swatch").count(), 23);
          const swatch = p.locator(".swatch span").first();
          const initial = await swatch.innerText();
          if (width === 375) await menu.click();
          await themeSwitch.focus();
          await p.keyboard.press("Space");
          await p.waitForTimeout(300);
          assert.notEqual(await swatch.innerText(), initial);
          await themeSwitch.click();
          if (width === 375) await menu.click();
        }
      }
      if (width === 375) await menu.click();
      await get("link", "Button").click();
      await p.locator("#button").waitFor();
      assert.deepEqual(errors, []);
      console.log(width, theme, "passed");
    }
    const sibling = await p.context().newPage();
    await sibling.goto(app.resolvedUrls.local[0]);
    await sibling.locator('.site[data-theme="light"]').waitFor();
    await sibling.evaluate(() => localStorage.setItem("theme", "dark"));
    await p.locator('.site[data-theme="dark"]').waitFor();
    await sibling.close();
    await context.close();
  }
} finally {
  await browser.close();
  app.httpServer.close();
}
