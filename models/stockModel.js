import BaseExtractor from "./baseExtractor.js";

export default class NSEExtractor extends BaseExtractor {
  constructor(page) {
    super(page);
    this.url = "https://www.nseindia.com/market-data/live-equity-market"; 
  }

  async extract() {
    
    await this.page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36"
    );

    
    await this.page.goto(this.url, { waitUntil: "networkidle2" });

    
    await this.page.waitForTimeout(3000); 
    await this.page.waitForSelector("table"); 

   
    const data = await this.page.evaluate(() => {
      const rows = document.querySelectorAll("table tr");
      const stocks = [];

      rows.forEach((row, index) => {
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

    console.log("Extracted", data.length, "rows");
    return data;
  }
}
