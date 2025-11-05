import fs from "fs";
import path from "path";
import { createObjectCsvWriter } from "csv-writer";

export async function saveCSV(filePath, data) {
  if (!data || !data.length) {
    console.log("⚠️ No data to save!");
    return;
  }

  const folder = path.dirname(filePath);
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });

  const csvWriter = createObjectCsvWriter({
    path: filePath,
    header: Object.keys(data[0]).map((key) => ({ id: key, title: key })),
  });

  await csvWriter.writeRecords(data);
  console.log("✅ CSV saved:", filePath);
}

export function saveJSON(filePath, data) {
  if (!data || !data.length) {
    console.log("⚠️ No data to save!");
    return;
  }

  const folder = path.dirname(filePath);
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("✅ JSON saved:", filePath);
}
