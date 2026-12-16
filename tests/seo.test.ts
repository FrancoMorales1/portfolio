/** robots.txt y sitemap.xml (ticket T-002, CA3 y CA4). */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { SITE_URL } from "../src/lib/site";

describe("robots", () => {
  it("permite todo y apunta al sitemap", () => {
    const result = robots();

    assert.deepEqual(result.rules, { userAgent: "*", allow: "/" });
    assert.equal(result.sitemap, `${SITE_URL}/sitemap.xml`);
  });
});

describe("sitemap", () => {
  it("lista cada idioma con sus alternates", () => {
    const entries = sitemap();

    assert.deepEqual(
      entries.map((e) => e.url),
      [`${SITE_URL}/es`, `${SITE_URL}/en`],
    );
    entries.forEach((entry) =>
      assert.deepEqual(entry.alternates?.languages, {
        es: `${SITE_URL}/es`,
        en: `${SITE_URL}/en`,
      }),
    );
  });
});
