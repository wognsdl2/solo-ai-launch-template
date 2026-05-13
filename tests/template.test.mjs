import assert from "node:assert/strict";
import { content } from "../content.js";

assert.ok(content.brand.length > 3);
assert.ok(content.headline.length > 30);
assert.equal(content.features.length, 3);
assert.equal(content.pricing.length, 3);
assert.ok(content.faqs.length >= 3);

for (const plan of content.pricing) {
  assert.ok(plan.price.startsWith("$"));
  assert.ok(plan.items.length >= 3);
}

console.log("Template content checks passed.");
