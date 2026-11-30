// Rebuilds the resume PDF from resume/resume.html with headless Chrome or Edge,
// then copies it into public/ so the site serves it. Run: npm run resume
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("Couldn't find Chrome or Edge to print the PDF.");

const out = resolve("resume/Somesh-Thakur-Resume.pdf");
execFileSync(browser, [
  "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
  `--print-to-pdf=${out}`, pathToFileURL(resolve("resume/resume.html")).href,
], { stdio: "ignore" });
copyFileSync(out, resolve("public/Somesh-Thakur-Resume.pdf"));
console.log("Resume saved to resume/ and public/");
