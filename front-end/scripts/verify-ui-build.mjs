import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Run after `npm run build`. Tests the emitted artifacts, not just the source.
const root = fileURLToPath(new URL("../", import.meta.url));
const chunks = path.join(root, ".next/static/chunks");
const cssFiles = (await readdir(chunks)).filter((name) =>
  name.endsWith(".css"),
);
assert.ok(cssFiles.length, "Next must emit a CSS asset");
const css = (
  await Promise.all(
    cssFiles.map((name) => readFile(path.join(chunks, name), "utf8")),
  )
).join("\n");
const html = await readFile(
  path.join(root, ".next/server/app/index.html"),
  "utf8",
);

for (const marker of [
  "Ближе к себе.",
  "app-preview/home.webp",
  "TestFlight",
  "Google Play",
  "SaqtauDr",
  'href="/privacy?lang=ru"',
]) {
  assert.ok(
    html.replaceAll("%2F", "/").includes(marker),
    `New marketing page must be wired into /: ${marker}`,
  );
}
for (const marker of ['class="hero ', 'class="motion-progress"']) {
  assert.ok(
    !html.includes(marker),
    `Archived markup must not be rendered: ${marker}`,
  );
}
for (const selector of [
  ".bg-background",
  ".bg-primary",
  ".text-foreground",
  ".rounded-2xl",
  ".lg\\:grid-cols-2",
  ".md\\:ml-60",
  ".min-h-11",
  ".motion-safe\\:animate-phone-in",
]) {
  assert.ok(css.includes(selector), `Tailwind must generate ${selector}`);
}
assert.ok(
  css.includes("prefers-reduced-motion"),
  "Reduced motion support must be emitted",
);
assert.ok(css.includes("@layer utilities"), "Utilities must be layered");
assert.ok(
  !/\.hero\s*\{|\.workspace-sidebar\s*\{|\.sa-btn\s*\{/.test(css),
  "No legacy layout rules may override utility classes",
);
console.log(
  `UI build verified: new home page, ${cssFiles.length} CSS asset(s), public and workspace utilities, reduced motion, no legacy layout styles.`,
);
