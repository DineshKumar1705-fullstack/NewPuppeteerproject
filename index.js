import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import extractors from "./extractors/index.js";
import { saveCSV, saveJSON } from "./services/fileService.js";

puppeteer.use(StealthPlugin());

async function main() {
  const browser = await puppeteer.launch({
    headless: false, // set true when production
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage(); // ✅ This is the correct Page object

  for (const [name, ExtractorClass] of Object.entries(extractors)) {
    try {
      const extractor = new ExtractorClass(page); // Pass Page object
      const data = await extractor.extract();

      await saveCSV(`output/${name.toLowerCase()}_stocks.csv`, data);
      await saveJSON(`output/${name.toLowerCase()}_stocks.json`, data);
    } catch (err) {
      console.log(`❌ Failed to extract data from ${name}:`, err.message);
    }
  }

  await browser.close();
}

main();
