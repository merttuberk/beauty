import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const OUT = "C:/Users/mertt/AppData/Local/Temp/claude/shots7";
mkdirSync(OUT, { recursive: true });
const B = "http://localhost:3100";
const b = await chromium.launch();
async function shot(url, name, w, h, full) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1.4 });
  await p.goto(`${B}${url}`, { waitUntil: "networkidle" });
  await p.waitForTimeout(1600);
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: !!full });
  await p.close(); console.log(name);
}
await shot("/", "foyer", 1440, 900);
await shot("/berber", "berber-top", 1440, 400);
await b.close(); console.log("done");
