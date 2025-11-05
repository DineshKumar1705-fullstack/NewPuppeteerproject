import BaseExtractor from "./baseExtractor.js";

export default class BSEExtractor extends BaseExtractor {
  constructor(page) {
    super(page);
    this.url = "https://www.bseindia.com/markets/Equity/EQReports/StockPrc.aspx"; // Example page
  }

  async extract() {
    console.log("🔹 Starting BSE extraction...");

    const page = this.page;

    try {
      await page.goto(this.url, { waitUntil: "networkidle2" });

      // BSE sometimes loads table slowly, so wait extra
      await page.waitForTimeout(5000); 
      await page.waitForSelector("table", { timeout: 10000 });

      const data = await page.evaluate(() => {
        const rows = document.querySelectorAll("table tr");
        const stocks = [];
        rows.forEach((row) => {
          const cells = row.querySelectorAll("td");
          if (cells.length) {
            stocks.push({
              name: cells[0]?.innerText.trim() || "N/A",
              price: cells[1]?.innerText.trim() || "N/A",
              change: cells[2]?.innerText.trim() || "N/A",
            });
          }
        });
        return stocks;
      });

      console.log(`✅ BSE extracted ${data.length} rows`);
      return data;
    } catch (err) {
      console.log("❌ BSE extraction failed:", err.message);

      // Try opening new page as fallback
      const newPage = await page.browser().newPage();
      console.log("🔹 Trying BSE extraction in a new page...");
      await newPage.goto(this.url, { waitUntil: "networkidle2" });
      await newPage.waitForTimeout(5000);
      await newPage.waitForSelector("table", { timeout: 10000 });

      const data = await newPage.evaluate(() => {
        const rows = document.querySelectorAll("table tr");
        const stocks = [];
        rows.forEach((row) => {
          const cells = row.querySelectorAll("td");
          if (cells.length) {
            stocks.push({
              name: cells[0]?.innerText.trim() || "N/A",
              price: cells[1]?.innerText.trim() || "N/A",
              change: cells[2]?.innerText.trim() || "N/A",
            });
          }
        });
        return stocks;
      });

      console.log(`✅ BSE extracted ${data.length} rows in new page`);
      await newPage.close();
      return data;
    }
  }
}
