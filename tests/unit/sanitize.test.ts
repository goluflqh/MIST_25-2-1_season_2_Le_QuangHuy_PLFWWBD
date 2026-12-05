import assert from "node:assert/strict";
import test from "node:test";
import { sanitizeText } from "../../lib/sanitize";

test("strips raw, encoded, double-encoded, and nested HTML tags idempotently", () => {
  const cases = [
    ["<b>Hello</b>", "Hello"],
    ["&lt;script&gt;alert(1)&lt;/script&gt;", "alert(1)"],
    ["&amp;lt;script&amp;gt;alert(1)&amp;lt;/script&amp;gt;", "alert(1)"],
    ["<scr<script>ipt>alert(1)</script>", "alert(1)"],
    ["Pin 12V &amp; 24V", "Pin 12V & 24V"],
    ["Giá < 500k", "Giá < 500k"],
  ] as const;

  for (const [input, expected] of cases) {
    const once = sanitizeText(input);
    const twice = sanitizeText(once);
    assert.equal(once, expected);
    assert.equal(twice, once);
    assert.equal(/<[^>]*>/.test(once), false);
  }
});
