import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({ preview: { port: 4181 } });
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message));
  await page.goto("http://localhost:4181");
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(1100);
    await page.screenshot({ path: width + ".png" });
    console.log(
      await page.evaluate(() => [innerWidth, document.body.scrollWidth]),
    );
  }
  if (
    (await page.locator(".intro a").count()) !== 1 ||
    !(await page
      .locator('a[href="https://github.com/yashrajsd/Pissel-SS"]')
      .count())
  )
    throw Error("CTA or GitHub link");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page
    .locator(".rail button")
    .first()
    .press("ArrowRight", { timeout: 2000 });
  console.log(await page.locator("[aria-pressed=true]").first().textContent());
  await page.locator('nav a[href="#preview"]').click({ timeout: 2500 });
  await page.locator(".tabs button").last().click({ timeout: 3000 });
  await page.locator(".voiceSample button").click();
  await page.waitForSelector(".voiceSample .playing");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const tab of await page.locator(".tabs button").all()) {
    await tab.click();
    await page.waitForSelector(".pointerPath");
    await page.waitForSelector(".loadingLines");
    await page.waitForSelector(".outputPanel p");
    console.log(
      await tab.textContent(),
      await page.locator(".resultTitle").innerText(),
    );
  }
  await page.locator(".stage").screenshot({ path: "sample.png" });
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.locator(".switch").click();
  await page.locator(".replay").click();
  await page.waitForSelector(".outputPanel p");
  await page.locator(".stage").screenshot({ path: "sample-wide.png" });
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.httpServer.close();
  process.exit();
}
