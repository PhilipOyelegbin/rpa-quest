import { Builder, By, until } from "selenium-webdriver";
import * as firefox from "selenium-webdriver/firefox.js";
import fs from "fs";

async function crawlSite(url, outputFile) {
  const options = new firefox.Options();
  options.addArguments("--headless");

  let driver = await new Builder()
    .forBrowser("firefox")
    .setFirefoxOptions(options)
    .build();
  try {
    console.log(`🔍 Crawling: ${url}`);

    const email = process.argv[4];
    const password = process.argv[5];
    if (
      url.includes("login") ||
      url.includes("signin") ||
      url.includes("auth")
    ) {
      await driver.wait(until.elementLocated(By.name("email")), 10000);
      await driver.findElement(By.name("email")).sendKeys(email);
      await driver.findElement(By.name("password")).sendKeys(password);
      await driver.findElement(By.css("button[type='submit']")).click();
      await driver.wait(until.urlContains("dashboard"), 10000);
      console.log("✅ Login successful, navigating to target page...");
    }

    await driver.get(url);
    const paragraphs = await driver.findElements(By.css("p"));
    const texts = [];
    for (let p of paragraphs) {
      const text = await p.getText();
      if (text.trim()) texts.push(text.trim());
    }

    const links = await driver.findElements(By.css("a"));
    const hrefs = [];
    for (let a of links) {
      const href = await a.getAttribute("href");
      if (href) hrefs.push(href);
    }

    const imgs = await driver.findElements(By.css("img"));
    const sources = [];
    for (let img of imgs) {
      const src = await img.getAttribute("src");
      if (src) sources.push(src);
    }

    const result = { url, texts, hrefs, sources };
    fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
    console.log(`✅ Data saved to ${outputFile}`);
  } catch (err) {
    console.error("❌ Error during crawl:", err.message);
  } finally {
    await driver.quit();
  }
}

(async () => {
  if (process.argv.length < 4) {
    console.error("Usage: node index.js <URL> <output.json>");
    process.exit(1);
  }
  await crawlSite(process.argv[2], process.argv[3]);
})();
