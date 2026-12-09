import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const rule = config.headers.find((item) => item.source === "/(.*)");
const headers = new Map(rule.headers.map(({ key, value }) => [key.toLowerCase(), value]));
const directives = new Map(
  headers.get("content-security-policy").split(";").map((item) => {
    const [name, ...sources] = item.trim().split(/\s+/);
    return [name, sources];
  })
);

const built = await build({
  entryPoints: [fileURLToPath(new URL("../src/sections/Contact.jsx", import.meta.url))],
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  external: ["react", "react/*"],
});
const module = { exports: {} };
const require = createRequire(import.meta.url);
new Function("require", "module", "exports", built.outputFiles[0].text)(require, module, module.exports);
const contact = renderToStaticMarkup(createElement(module.exports.default));
const inputs = [...contact.matchAll(/<input\b[^>]*>/g)].map(([tag]) => tag);
const input = (name) => inputs.find((tag) => tag.includes(`name="${name}"`));

test("Vercel header configuration covers every route", () => {
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("x-frame-options"), "DENY");
  assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(headers.get("cross-origin-opener-policy"), "same-origin");
  assert.equal(headers.get("strict-transport-security"), "max-age=31536000");
  for (const capability of ["camera", "microphone", "geolocation", "payment", "usb"]) {
    assert(headers.get("permissions-policy").includes(`${capability}=()`));
  }
});

test("CSP blocks inline scripts, embedded pages, plugins, and base-tag changes", () => {
  assert.deepEqual(directives.get("default-src"), ["'self'"]);
  assert.deepEqual(directives.get("script-src"), ["'self'"]);
  assert.deepEqual(directives.get("script-src-attr"), ["'none'"]);
  for (const name of ["frame-src", "frame-ancestors", "object-src", "base-uri"]) {
    assert.deepEqual(directives.get(name), ["'none'"]);
  }
  assert(directives.has("upgrade-insecure-requests"));
});

test("CSP preserves current fonts, icons, images, inline styles, and form submission", () => {
  assert(directives.get("style-src").includes("https://fonts.googleapis.com"));
  assert(directives.get("style-src").includes("https://cdn.jsdelivr.net"));
  assert(directives.get("style-src").includes("'unsafe-inline'"));
  assert(directives.get("font-src").includes("https://fonts.gstatic.com"));
  assert(directives.get("font-src").includes("https://cdn.jsdelivr.net"));
  assert(directives.get("img-src").includes("'self'"));
  assert(directives.get("img-src").includes("https://cdn.jsdelivr.net"));
  assert(directives.get("img-src").includes("data:"));
  assert.deepEqual(directives.get("connect-src"), ["'self'"]);
  assert.deepEqual(directives.get("form-action"), ["https://formsubmit.co"]);
});

test("contact requests the existing provider's CAPTCHA", () => {
  const form = contact.match(/<form\b[^>]*>/)?.[0];
  assert.match(form, /action="https:\/\/formsubmit\.co\/dspuspayani@gmail\.com"/);
  assert.match(form, /method="POST"/i);
  assert.match(input("_captcha"), /type="hidden"/);
  assert.match(input("_captcha"), /value="true"/);
  assert.doesNotMatch(contact, /name="_captcha"[^>]*value="false"/);
  assert.match(contact, /CAPTCHA check/);
});

test("honeypot is submitted but remains hidden and outside the keyboard tab order", () => {
  const honey = input("_honey");
  assert.match(honey, /type="text"/);
  assert.match(honey, /class="hidden"/);
  assert.match(honey, /tabindex="-1"/i);
  assert.match(honey, /autocomplete="off"/i);
  assert.match(honey, /aria-hidden="true"/);
  assert.doesNotMatch(honey, /\srequired(?:=|\s|>)/);
});

test("legitimate messages keep native validation and bounded field lengths", () => {
  for (const [name, limit] of [["name", 100], ["email", 254], ["subject", 160]]) {
    assert.match(input(name), /\srequired=""/);
    assert.match(input(name), new RegExp(`maxlength="${limit}"`, "i"));
    assert.match(input(name), /aria-label="[^"]+"/);
  }
  assert.match(input("email"), /type="email"/);
  const message = contact.match(/<textarea\b[^>]*>/)?.[0];
  assert.match(message, /name="message"/);
  assert.match(message, /maxlength="5000"/i);
  assert.match(message, /\srequired=""/);
  assert.equal([...contact.matchAll(/<button\b[^>]*type="submit"/g)].length, 1);
});

test("external links opened in new tabs isolate their opener", () => {
  function checkFolder(folder) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const location = new URL(entry.name + (entry.isDirectory() ? "/" : ""), folder);
      if (entry.isDirectory()) {
        checkFolder(location);
      } else if (entry.name.endsWith(".jsx")) {
        const source = readFileSync(location, "utf8");
        for (const [tag] of source.matchAll(/<a\s[\s\S]*?>/g)) {
          if (tag.includes('target="_blank"')) {
            assert.match(tag, /rel="[^"]*\bnoopener\b[^"]*"/, location.pathname);
            assert.match(tag, /rel="[^"]*\bnoreferrer\b[^"]*"/, location.pathname);
          }
        }
      }
    }
  }
  checkFolder(new URL("../src/", import.meta.url));
});
