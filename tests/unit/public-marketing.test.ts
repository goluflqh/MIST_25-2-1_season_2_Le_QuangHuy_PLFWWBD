import assert from "node:assert/strict";
import test from "node:test";
import robots from "../../app/robots";
import sitemap from "../../app/sitemap";
import { getValidGaMeasurementId, resolveOutboundTrackingEvent } from "../../lib/analytics";
import { hasPriceUnit, normalizePriceRange, toValidPricingDate } from "../../lib/pricing-display";
import { normalizeQuoteIntent, parseQuoteHref, QUOTE_INTENT_TTL_MS } from "../../lib/quote-intent";
import { buildPrivateMetadata, getAbsoluteUrl, marketingSitemapRoutes } from "../../lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildLocalBusinessJsonLd } from "../../lib/structured-data";

test("marketing sitemap includes public service and privacy routes", () => {
  const routes = new Set<string>(marketingSitemapRoutes.map((route) => route.path));

  assert.deepEqual(
    ["/dich-vu", "/tra-cuu-bao-hanh", "/quyen-rieng-tu"].every((path) => routes.has(path)),
    true
  );
});

test("service hub breadcrumb resolves to the canonical service route", () => {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Trang chủ", path: "/" },
    { name: "Dịch vụ", path: "/dich-vu" },
  ]);

  assert.equal(breadcrumb.itemListElement[1]?.item, getAbsoluteUrl("/dich-vu"));
});

test("pricing display normalizes ungrouped ranges without duplicating units", () => {
  assert.equal(normalizePriceRange("700000 - 4.000.000 VNĐ"), "700.000–4.000.000 VNĐ");
  assert.equal(normalizePriceRange("350.000 - 800.000"), "350.000–800.000");
  assert.equal(normalizePriceRange("700000đ/cam"), "700.000đ/cam");
  assert.equal(hasPriceUnit("700.000 VNĐ"), true);
  assert.equal(hasPriceUnit("700.000 VND"), true);
  assert.equal(hasPriceUnit("700.000đ"), true);
  assert.equal(hasPriceUnit("700.000 đ/cam"), true);
  assert.equal(hasPriceUnit("700.000"), false);
});

test("pricing update dates remain valid after cache serialization", () => {
  assert.equal(toValidPricingDate("2026-07-11T00:00:00.000Z")?.toISOString(), "2026-07-11T00:00:00.000Z");
  assert.equal(toValidPricingDate(new Date("2026-07-10T00:00:00.000Z"))?.toISOString(), "2026-07-10T00:00:00.000Z");
  assert.equal(toValidPricingDate("not-a-date"), null);
  assert.equal(toValidPricingDate(undefined), null);
});

test("robots.txt allows auth pages to emit noindex while disallowing private portals and APIs", () => {
  const config = robots();
  const rule = Array.isArray(config.rules) ? config.rules[0] : config.rules;
  const disallowed = new Set(Array.isArray(rule?.disallow) ? rule.disallow : [rule?.disallow]);

  assert.equal(disallowed.has("/api/"), true);
  assert.equal(disallowed.has("/dashboard"), true);
  assert.equal(disallowed.has("/tai-khoan"), true);
  assert.equal(disallowed.has("/dang-nhap"), false);
  assert.equal(disallowed.has("/dang-ky"), false);
});

test("private metadata marks auth and portal pages as noindex, nofollow", () => {
  const metadata = buildPrivateMetadata({
    title: "Đăng Nhập Hệ Thống",
    description: "Đăng nhập tài khoản",
  });

  assert.deepEqual(metadata.robots, {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  });
});

test("sitemap exposes bilingual alternates for /gioi-thieu and /en/about", () => {
  const entries = sitemap();
  const viAbout = entries.find((entry) => entry.url === getAbsoluteUrl("/gioi-thieu"));
  const enAbout = entries.find((entry) => entry.url === getAbsoluteUrl("/en/about"));

  assert.equal(viAbout?.alternates?.languages?.en, getAbsoluteUrl("/en/about"));
  assert.equal(enAbout?.alternates?.languages?.vi, getAbsoluteUrl("/gioi-thieu"));
});

test("quote intent helpers extract service/source and reject expired intents", () => {
  assert.deepEqual(
    parseQuoteHref("/?service=DONG_PIN&source=service-dong-pin#quote"),
    { service: "DONG_PIN", source: "service-dong-pin" }
  );

  const now = 1_700_000_000_000;
  assert.deepEqual(
    normalizeQuoteIntent(
      { service: "CAMERA", source: "service-camera", fromPath: "/dich-vu/camera", savedAt: now - 1_000 },
      now
    ),
    { service: "CAMERA", source: "service-camera", fromPath: "/dich-vu/camera", savedAt: now - 1_000 }
  );
  assert.equal(
    normalizeQuoteIntent({ source: "service-camera", savedAt: now - QUOTE_INTENT_TTL_MS - 1 }, now),
    null
  );
});

test("structured data includes offer catalog and FAQ schema helpers", () => {
  const business = buildLocalBusinessJsonLd();
  assert.equal(business.hasOfferCatalog.itemListElement.length, 6);

  const faq = buildFaqJsonLd([{ question: "Hỏi?", answer: "Đáp." }]);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.mainEntity[0]?.name, "Hỏi?");
});

test("sitemap includes dedicated Da Nang battery sub-service landing pages", () => {
  const routes = new Set<string>(marketingSitemapRoutes.map((route) => route.path));

  assert.equal(routes.has("/dich-vu/dong-pin-xe-dien-da-nang"), true);
  assert.equal(routes.has("/dich-vu/dong-pin-may-khoan-da-nang"), true);
});

test("analytics helpers validate GA4 measurement IDs and map outbound CTA events", () => {
  assert.equal(getValidGaMeasurementId("G-ABC123456"), "G-ABC123456");
  assert.equal(getValidGaMeasurementId("  g-abc999  "), "g-abc999");
  assert.equal(getValidGaMeasurementId(""), null);
  assert.equal(getValidGaMeasurementId("G-123';alert(1)"), null);

  assert.equal(resolveOutboundTrackingEvent("tel:0987443258"), "click_hotline");
  assert.equal(resolveOutboundTrackingEvent("https://zalo.me/0987443258"), "click_zalo");
  assert.equal(resolveOutboundTrackingEvent("https://maps.app.goo.gl/gCtACM49w2sPEc5dA"), "click_maps");
  assert.equal(resolveOutboundTrackingEvent("/bao-gia"), null);
});
