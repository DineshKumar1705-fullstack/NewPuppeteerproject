import puppeteer from "puppeteer";

export async function launchBrowser(headless = true) {
  return await puppeteer.launch({
    headless,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
}

export async function closeBrowser(browser) {
  if (browser) await browser.close();
}

export async function retry(fn, attempts = 3, delay = 2000) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      console.log(`⚠️ Attempt ${i + 1} failed, retrying in ${delay}ms...`);
      await new Promise((res) => setTimeout(res, delay));
    }
  }
  throw lastError;
}
