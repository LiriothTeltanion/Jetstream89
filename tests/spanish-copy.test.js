import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const pages = fs.readdirSync(root).filter((name) => name.endsWith(".html") && name !== "404.html");
const table = fs.readFileSync(path.join(root, "assets", "phrases-es.js"), "utf8");
const phrases = new Set([...table.matchAll(/^ {4}"((?:[^"\\]|\\.)+)": "/gm)].map((match) => match[1]));
const VOID = new Set(["area", "br", "hr", "img", "input", "link", "meta", "source"]);
const HIDDEN = new Set(["script", "style", "title", "noscript"]);

// Names, places and genre words that read the same in both languages.
const SAME = new Set([
  "JETSTREAM", "JETSTREAM89", "EN", "ES", "JR", "KC", "EDITORIAL", "EN / ES", "LOCAL", "DEMO",
  "Jack", "Jack Rodríguez", "Kevin Cusnir", "Nova Music Lab", "Spotify", "GitHub", "GitHub Pages",
  "Next.js", "TypeScript", "PostgreSQL", "Supabase", "AzuraCast",
  "Rock", "Hard Rock", "Heavy Metal", "Heavy", "Arena", "Glam", "Power", "Thrash", "Grunge", "Industrial",
  "Rock Classics", "All Out 80s", "All Out 90s", "80s Arena Rock", "90s Alternative", "Progressive Altitude", "Crosswind",
  "Afterburner Anthem", "Neon Runway", "Progressive Horizon",
  "Jetstream Prime", "Metal Afterburner", "Midnight Landing", "The Rock Drive", "Jetstream Control",
  "Retro Runway", "Cockpit Conversations", "The Briefing Room", "Guest Flight"
]);

/** List the visible text nodes that carry no translation key. */
function unkeyedText(html) {
  const stack = [];
  const found = [];
  const body = html.slice(html.indexOf("<body"));
  for (const part of body.split(/(<[^>]+>)/)) {
    if (part.startsWith("<!")) continue;
    if (part.startsWith("</")) {
      const tag = part.slice(2, -1).trim().toLowerCase();
      const index = stack.findLastIndex((entry) => entry.tag === tag);
      if (index >= 0) stack.length = index;
      continue;
    }
    if (part.startsWith("<")) {
      const tag = part.slice(1).split(/[\s/>]/)[0].toLowerCase();
      if (!VOID.has(tag) && !part.endsWith("/>")) {
        stack.push({ tag, skip: HIDDEN.has(tag) || part.includes("data-i18n=") });
      }
      continue;
    }
    const phrase = part.trim().replaceAll("&amp;", "&");
    if (/[a-z]{2}/i.test(phrase) && !stack.some((entry) => entry.skip)) found.push(phrase);
  }
  return found;
}

for (const page of pages) {
  test(`${page} has Spanish for every visible phrase`, () => {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /assets\/phrases-es\.js/);
    const missing = unkeyedText(html).filter((phrase) => !phrases.has(phrase) && !SAME.has(phrase));
    assert.deepEqual([...new Set(missing)], []);
  });
}
