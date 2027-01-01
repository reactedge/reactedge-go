import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import contract from "../src/app/reactedge/contracts/categoryfaq/home.json" with { type: "json" };

test("homepage renders all five FAQ disclosures once outside script payloads", () => {
  const page = readFileSync(".next/server/app/index.html", "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  const items = [...page.matchAll(/<details><summary>(.*?)<\/summary><p class="categoryfaq__answer">(.*?)<\/p><\/details>/gs)];
  assert.equal(items.length, 5);
  assert.deepEqual(items.map(([, question, answer]) => ({ question, answer })), contract.data.faqs);
});

for (const route of ["index", "privacy"]) {
  test(`${route} renders only its intended JSON-LD blocks with matching page metadata`, () => {
    const html = readFileSync(`.next/server/app/${route}.html`, "utf8");
    const scripts = html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs);
    const blocks = Array.from(scripts, ([, content]) => JSON.parse(content));
    const types = route === "index" ? ["Organization", "WebPage", "WebSite"] : ["WebPage"];
    assert.deepEqual(blocks.map((block) => block["@type"]).sort(), types);
    for (const block of blocks) assert.equal(block["@context"], "https://schema.org");

    const page = blocks.find((block) => block["@type"] === "WebPage");
    assert.equal(page.name, html.match(/<title>(.*?)<\/title>/)[1]);
    assert.equal(page.description, html.match(/<meta name="description" content="([^"]+)"/)[1]);

    if (route === "index") {
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
      const website = blocks.find((block) => block["@type"] === "WebSite");
      const organization = blocks.find((block) => block["@type"] === "Organization");
      assert.equal(website.url, new URL(canonical).href);
      assert.equal(website.name, "ReactEdge Go");
      assert.equal(organization.name, "ReactEdge");
      assert.equal(page.image, new URL("/opengraph-image", canonical).href);
    }
  });
}
