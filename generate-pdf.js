import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const input = `file://${path.join(__dirname, "resume.html")}`;
const output = path.join(__dirname, "resume.pdf");

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();

await page.goto(input, { waitUntil: "networkidle0" });
await page.pdf({
  path: output,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});

await browser.close();
console.log(`Created ${output}`);
