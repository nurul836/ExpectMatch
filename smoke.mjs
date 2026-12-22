import { chromium } from "playwright";
import { createServer } from "node:http";
import fs from "node:fs";
import assert from "node:assert/strict";
import path from "node:path";
const url = process.argv[2] || "http://127.0.0.1:4173/ExpectMatch/";
const server = createServer((req, res) => {
  const file = path.resolve(
    "out",
    decodeURIComponent(req.url.split("?")[0].replace(/^\/ExpectMatch\//, "")) ||
      "index.html",
  );
  if (
    !file.startsWith(path.resolve("out") + path.sep) ||
    !fs.existsSync(file) ||
    !fs.statSync(file).isFile()
  ) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.setHeader(
    "Content-Type",
    {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript",
      ".woff2": "font/woff2",
      ".webp": "image/webp",
    }[path.extname(file)] || "text/plain",
  );
  fs.createReadStream(file).pipe(res);
});
if (!process.argv[2]) server.listen(4173, "127.0.0.1");
const browser = await chromium.launch({ channel: "chrome" });
fs.mkdirSync(".local", { recursive: true });
try {
  for (const width of [1440, 390, 768, 320]) {
    const p = await browser.newPage({ viewport: { width, height: 950 } });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const check = async (label) => {
      await p.waitForTimeout(130);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        label + " overflow " + width,
      );
      assert(
        await p.evaluate(() =>
          Array.from(document.images).every(
            (i) => !i.complete || i.naturalWidth > 0,
          ),
        ),
        label + " image",
      );
    };
    const click = async (s) => {
      await p.locator(s).first().click();
      await check(s);
    };
    const go = async (hash) => {
      await p.goto(url + "#" + hash);
      await check(hash);
    };
    await p.goto(url, { waitUntil: "networkidle" });
    await check("home");
    await p.screenshot({ path: ".local/home" + width + ".png" });
    await click(width > 900 ? "nav button" : ".mobile");
    await click('nav a[href="#ad"]');
    await click(".examples button");
    await p.getByText(/High risk/).waitFor();
    await go("home");
    await click(".examples button");
    await p.locator("select").selectOption("Lowest price");
    await click(".heart");
    await click("article:nth-child(1) button.outlineBtn");
    await click("article:nth-child(2) button.outlineBtn");
    await click(".compare button");
    await click(".compareGrid a");
    await p.locator(".detail").waitFor();
    await go("finder");
    await click('[aria-label="Image search"]');
    await p.locator("input[type=file]").setInputFiles("public/1.webp");
    await click(".searchbox .primary");
    await p.locator("article").first().waitFor();
    await go("home");
    await click('[aria-label="Paste link"]');
    await click(".examples button");
    await go("buy");
    await click(".examples button:nth-of-type(2)");
    await p.getByText(/Best fit/).waitFor();
    await go("reality");
    await click(".sample");
    await p.getByText("Promise check").waitFor();
    for (const dest of ["how", "reports", "dashboard", "history", "saved"])
      await go(dest);
    await p.reload({ waitUntil: "networkidle" });
    assert.equal(await p.locator("article").count(), 3);
    await click(".heart");
    await go("history");
    await click('[aria-label="Delete search"]');
    await click(".list button");
    assert.deepEqual(errors, []);
    console.log("Passed", width);
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
