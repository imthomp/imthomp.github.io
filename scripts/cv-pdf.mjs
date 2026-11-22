// Renders the built /cv page to public/cv.pdf. Run via `npm run cv:pdf` after editing CV content.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const port = 4329;
const astro = fileURLToPath(new URL("../node_modules/astro/bin/astro.mjs", import.meta.url));
const preview = spawn(process.execPath, [astro, "preview", "--port", String(port)], {
	stdio: "ignore",
});

try {
	const url = `http://localhost:${port}/cv/`;
	for (let i = 0; ; i++) {
		try {
			if ((await fetch(url)).ok) break;
		} catch {}
		if (i > 50) throw new Error("astro preview did not start");
		await new Promise((r) => setTimeout(r, 200));
	}

	const browser = await chromium.launch();
	const page = await browser.newPage({ colorScheme: "light" });
	await page.goto(url, { waitUntil: "networkidle" });
	await page.evaluate(() => document.fonts.ready);
	await page.emulateMedia({ media: "print" });
	await page.pdf({
		path: "public/cv.pdf",
		format: "Letter",
		margin: { top: "0.5in", bottom: "0.5in", left: "0.4in", right: "0.4in" },
	});
	await browser.close();
	console.log("Wrote public/cv.pdf");
} finally {
	preview.kill();
}
