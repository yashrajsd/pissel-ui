import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4182, strictPort: true },
});
const url = "http://127.0.0.1:4182";
const browser = await chromium.launch({ channel: "msedge" });
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(5000);
  await page.goto(url);
  await page.waitForSelector(".beta-hello");
  await page.locator(".beta-hello button").click();
  if (process.argv.includes("--share")) {
    const share = await browser.newPage({
      viewport: { width: 1200, height: 630 },
    });
    await share.goto(url);
    await share.evaluate(async () => {
      await document.fonts.ready;
      const wrap = document.createElement("div");
      wrap.style.cssText =
        "position:fixed;inset:0;z-index:100;background:radial-gradient(circle at 90% 2%,#ffbd56,transparent 55%),linear-gradient(125deg,#ff671d,#ff7da9 73%,#c891ff);color:#211632;padding:62px;letter-spacing:-.06em";
      wrap.innerHTML =
        '<div style="font-weight:740;font-size:44px;letter-spacing:-.07em">Pissel</div><div style="font-size:112px;line-height:.94;font-weight:600;letter-spacing:-.085em;margin:68px 0 55px">Capture<br/>smarter.</div><div style="font-size:30px;letter-spacing:-.045em">Free screenshot OCR for Windows</div>';
      document.body.appendChild(wrap);
      for (const [id, x, y, w] of [
        ["code", 601, 235, 315],
        ["study", 863, 285, 287],
        ["rose", 750, 58, 302],
      ]) {
        const img = new Image();
        img.src = "/jelly/" + id + ".png";
        img.style.cssText =
          "position:absolute;left:" +
          x +
          "px;top:" +
          y +
          "px;width:" +
          w +
          "px;filter:drop-shadow(0 18px 20px #73213a40)";
        wrap.appendChild(img);
        await img.decode();
      }
    });
    await share.screenshot({ path: "public/share.png" });
    await share.close();
  }
  assert.equal(
    await page.locator("#download a.pill").getAttribute("href"),
    "https://github.com/yashrajsd/Pissel-SS/releases/latest/download/Pissel-Setup-x64.exe",
  );
  for (const width of [1366, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);
    if (process.argv.includes("--screens") && width !== 320)
      await page.screenshot({ path: "node_modules/hero" + width + ".png" });
    for (const selector of [
      "#features",
      "#characters",
      "#preview",
      "#download",
    ]) {
      await page.locator(selector).evaluate((el) => el.scrollIntoView());
      await page.waitForTimeout(150);
      if (process.argv.includes("--screens") && width !== 320)
        await page.screenshot({
          path: "node_modules/" + selector.slice(1) + width + ".png",
        });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
        selector + " overflow at " + width,
      );
    }
    console.log("Layout", width);
  }
  await page.locator(".featurePicker").scrollIntoViewIfNeeded();
  for (let i = 0; i < 10; i++) {
    await page.locator(".featurePicker").selectOption(String(i));
    const title = await page
      .locator(".featurePicker option:checked")
      .innerText();
    await page
      .locator("#scene")
      .getByText(title.split(" / ")[1], { exact: true })
      .waitFor();
  }
  await page.setViewportSize({ width: 1366, height: 850 });
  for (const btn of await page.locator(".featureList button").all()) {
    await btn.click();
    await page
      .getByRole("heading", {
        name: (await btn.innerText())
          .replace(/^\d+\s*/, "")
          .replace("↗", "")
          .trim(),
        exact: true,
      })
      .waitFor();
  }
  for (const btn of await page.locator(".cast button").all()) {
    await btn.click();
    assert.equal(await btn.getAttribute("aria-pressed"), "true");
  }
  for (const btn of await page.locator(".tabs button").all()) {
    await btn.click();
    await page.locator(".outputPanel p").waitFor();
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".replay").click();
  await page.locator(".loadingLines").waitFor();
  await page.locator(".outputPanel p").waitFor();
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.goto(url);
  assert.equal(await staticPage.locator("h1").count(), 1);
  assert.equal(await staticPage.locator(".featureList button").count(), 10);
  assert.equal(await staticPage.locator("#requirements dt").count(), 6);
  JSON.parse(
    await staticPage
      .locator('script[type="application/ld+json"]')
      .textContent(),
  );
  assert.deepEqual(errors, []);
  console.log(
    "Feature controls, characters, demos, hydration, static HTML and JSON-LD passed.",
  );
} finally {
  console.log(errors);
  await browser.close();
  server.httpServer.close();
}
