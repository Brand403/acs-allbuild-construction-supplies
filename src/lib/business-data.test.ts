import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  BOOKING_PATH,
  BUSINESS,
  FAQS,
  PROFILE_LINKS,
  SERVICE_AREAS,
  formatPhoneHref,
} from "./business-data.ts";
import { SERVICES } from "./services-data.ts";

describe("business data", () => {
  test("keeps booking CTAs anchored to the quote form", () => {
    assert.equal(BOOKING_PATH, "/contact#book");
  });

  test("normalizes Philippine phone numbers into tel hrefs", () => {
    assert.equal(formatPhoneHref("0962 541 7146"), "tel:+639625417146");
  });

  test("contains real Newgen contact and trust content", () => {
    assert.equal(BUSINESS.name, "Newgen Engineering Services");
    assert.equal(BUSINESS.email, "newgen.engr@gmail.com");
    assert.ok(PROFILE_LINKS.length >= 4);
    assert.ok(SERVICE_AREAS.length >= 20);
    assert.ok(FAQS.length >= 5);
  });
});

describe("service detail media", () => {
  test("provides two unique, attributed Pexels images for every service", () => {
    const imagePaths = SERVICES.flatMap((service) => [
      service.heroImage.src,
      service.detailImage.src,
    ]);

    assert.equal(new Set(imagePaths).size, SERVICES.length * 2);

    for (const service of SERVICES) {
      for (const image of [service.heroImage, service.detailImage]) {
        assert.match(image.src, /^\/assets\/services\/.+\.webp$/);
        assert.ok(image.alt.length >= 20);
        assert.ok(image.photographer.length >= 2);
        assert.match(image.sourceUrl, /^https:\/\/(www\.)?pexels\.com\/photo\//);
      }
    }
  });
});
