import puppeteer from "puppeteer";
import axios from "axios";
import fs from "fs-extra";

(async () => {
  if (process.argv.length < 5) {
    console.error("Usage: node index.js <URL> <SELECTOR> <TEXT>");
    process.exit(1);
  }
  try {
    const startTime = Date.now();

    const browser = await puppeteer.launch({
      headless: true,
      executablePath: "/usr/bin/google-chrome",
    });
    const page = await browser.newPage();

    const url = `${process.argv[2]}`;
    await page.goto(url, { waitUntil: "networkidle2" });
    await page.type(`${process.argv[3]}`, `${process.argv[4]}`);
    await page.keyboard.press("Enter");
    await page.waitForNavigation({ waitUntil: "networkidle2" });
    await page.setDefaultTimeout(2000);

    const pdfLinks = await page.$$eval("a[href$='.pdf']", (links) =>
      links.map((link) => link.href),
    );
    if (pdfLinks.length === 0) {
      console.log("No PDF links found.");
      await browser.close();
      return;
    }

    const uniqueLinks = [...new Set(pdfLinks)];
    const topFiveLinks = uniqueLinks.slice(0, 3);

    const saveDir = "./pdfs";
    await fs.ensureDir(saveDir);

    await Promise.all(
      topFiveLinks.map(async (pdfUrl) => {
        const pdfName = pdfUrl.split("/").pop();
        const response = await axios.get(pdfUrl, {
          responseType: "arraybuffer",
          timeout: 30000,
        });
        await fs.writeFile(`${saveDir}/${pdfName}`, response.data);
      }),
    );

    await browser.close();

    const endTime = Date.now();
    console.log(`Execution Time: ${(endTime - startTime) / 1000} seconds`);
  } catch (error) {
    console.error("Error occurred:", error.message);
    process.exit(1);
  }
})();
