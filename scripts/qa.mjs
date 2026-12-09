// QA: Screenshots (Desktop + Mobil), axe-Barrierefreiheit, Lighthouse (mobil)
// Aufruf: npm run build && npm run qa   (Vorschau-Server wird automatisch gestartet)
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { AxeBuilder } = await import("@axe-core/playwright");

const PORT = 4329, URL0 = `http://localhost:${PORT}`;
const seiten = ["/", "/impressum/", "/datenschutz/"];
mkdirSync("qa-ergebnis", { recursive: true });

const server = spawn("npx", ["astro", "preview", "--port", String(PORT)], { stdio: "ignore" });
for (let i = 0; i < 60; i++) { try { await fetch(URL0); break; } catch { await new Promise((r) => setTimeout(r, 500)); } }

const browser = await chromium.launch();
const bericht = [];
for (const [name, opt] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["mobil", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
  const ctx = await browser.newContext({ ...opt, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const s of seiten) {
    await page.goto(URL0 + s, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("sichtbar"));
      document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState("networkidle");
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const v = axe.violations.map((x) => `${x.id} (${x.impact}): ${x.nodes.length}× – ${x.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    bericht.push(`axe ${name} ${s}: ${v.length ? v.join("\n   ") : "keine Verstöße"}`);
    const slug = s === "/" ? "start" : s.replaceAll("/", "");
    await page.screenshot({ path: `qa-ergebnis/${name}-${slug}.png`, fullPage: true });
    if (s === "/") await page.screenshot({ path: `qa-ergebnis/${name}-hero.png` });
  }
  await ctx.close();
}
await browser.close();

// Lighthouse (mobil, Standard-Drosselung)
const lh = spawn("npx", ["lighthouse", URL0 + "/", "--quiet", "--output=json", "--output-path=qa-ergebnis/lighthouse.json", "--chrome-flags=--headless --no-sandbox", "--only-categories=performance,accessibility,best-practices,seo"], { stdio: "inherit", env: { ...process.env, CHROME_PATH: chromium.executablePath() } });
await new Promise((r) => lh.on("exit", r));
try {
  const j = JSON.parse((await import("node:fs")).readFileSync("qa-ergebnis/lighthouse.json", "utf8"));
  bericht.push("Lighthouse mobil: " + Object.values(j.categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`).join(", "));
} catch (e) { bericht.push("Lighthouse fehlgeschlagen: " + e.message); }
server.kill();
spawn("npx", ["astro", "preview", "stop"], { stdio: "ignore" });
writeFileSync("qa-ergebnis/bericht.txt", bericht.join("\n") + "\n");
console.log(bericht.join("\n"));
