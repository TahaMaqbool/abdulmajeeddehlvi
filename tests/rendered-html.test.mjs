import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = "https://abdulmajeeddehlvi.netlify.app";
const pages = [
  ["/", "index.html", "en", "ltr", "/", "/ur"],
  ["/ur", "ur.html", "ur", "rtl", "/", "/ur"],
  ["/en/work", "en/work.html", "en", "ltr", "/en/work", "/ur/work"],
  ["/ur/work", "ur/work.html", "ur", "rtl", "/en/work", "/ur/work"],
];

function output(file) {
  return readFile(new URL(`../out/${file}`, import.meta.url), "utf8");
}

function linkUrl(html, attributes) {
  const link = html.match(new RegExp(`<link ${attributes} href="([^"]+)"`));
  assert.ok(link, attributes);
  return new URL(link[1]).href;
}

test("public pages ship with static content, self-canonicals, and reciprocal translations", async () => {
  for (const [path, file, language, direction, english, urdu] of pages) {
    const html = await output(file);
    assert.ok(html.includes(`<html lang="${language}" dir="${direction}"`), path);
    assert.equal(linkUrl(html, 'rel="canonical"'), origin + path);
    assert.equal(linkUrl(html, 'rel="alternate" hrefLang="en"'), origin + english);
    assert.equal(linkUrl(html, 'rel="alternate" hrefLang="ur"'), origin + urdu);
    assert.equal(linkUrl(html, 'rel="alternate" hrefLang="x-default"'), origin + english);
    assert.match(html, /<h1\b/);
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.doesNotMatch(html, /codex-preview|\bnoindex\b/);
  }

  const home = await output("index.html");
  assert.match(home, /Pakistani Nastaliq Calligrapher/);
  assert.match(home, /Maintained by the family of Abdul Majeed/);
  assert.match(home, /17 February 1994/);
  assert.match(home, /href="https:\/\/tareekhepakistan\.com\/detail\/2210"/);

  const personId = `${origin}/#abdul-majeed-dehlvi`;
  for (const file of ["index.html", "ur.html"]) {
    const html = await output(file);
    const schema = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert.ok(schema, file);
    const [website, page, person] = JSON.parse(schema[1])["@graph"];
    assert.equal(website["@type"], "WebSite");
    assert.equal(website.name, "Abdul Majeed Dehlvi Family Archive");
    assert.equal(page.mainEntity["@id"], personId);
    assert.equal(person["@type"], "Person");
    assert.equal(person["@id"], personId);
    assert.equal(person.deathDate, "1994-02-17");
  }
});

test("robots and sitemap list the live canonical pages and real artwork files", async () => {
  const robots = await output("robots.txt");
  assert.match(robots, /User-Agent: \*\s+Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));

  const sitemap = await output("sitemap.xml");
  const pageUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(pageUrls.sort(), pages.map(([path]) => origin + path).sort());
  assert.equal([...sitemap.matchAll(/hreflang="x-default"/g)].length, pages.length);

  const artworkUrls = new Set([...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((match) => match[1]));
  assert.ok(artworkUrls.has(`${origin}/images/artworks/1.jpg`));
  for (const url of artworkUrls) {
    const artwork = new URL(url);
    assert.equal(artwork.origin, origin);
    const bytes = await readFile(new URL(`../out${artwork.pathname}`, import.meta.url));
    assert.ok(bytes.length > 0, url);
  }
});

test("Netlify export includes legacy redirects and the existing Search Console verification", async () => {
  const redirects = await output("_redirects");
  assert.match(redirects, /^\/home\.html\s+\/\s+301$/m);
  assert.match(redirects, /^\/index\.php\s+\/\s+301$/m);
  assert.match(redirects, /^\/en\s+\/\s+301!$/m);
  assert.match(redirects, /^\/images\/portfolio\/:file\s+\/images\/artworks\/:file\s+301$/m);
  assert.equal((await output("googled9469e991467dfd5.html")).trim(),
    "google-site-verification: googled9469e991467dfd5.html");
});
