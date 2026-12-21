import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { rates } from "../src/checkout/rates.ts";
import { taxFor } from "../src/checkout/tax.ts";

const cart = { id: "c1", items: [{ sku: "morning", name: "Morning Blend", priceCents: 2400, quantity: 1 }], codes: [], discountCents: 0, taxCents: 0, shippingCents: 0, subscription: true };

test("tax rate is cached per postal code and expires after a day", async () => {
  const lookup = mock.method(rates, "lookup", async () => 0.08);
  mock.timers.enable({ apis: ["Date"], now: 0 });
  try {
    assert.equal(await taxFor(cart, { postalCode: "94110" }), 192);
    assert.equal(await taxFor(cart, { postalCode: "94110" }), 192);
    assert.equal(lookup.mock.callCount(), 1);
    mock.timers.tick(24 * 60 * 60 * 1000 + 1);
    await taxFor(cart, { postalCode: "94110" });
    assert.equal(lookup.mock.callCount(), 2);
  } finally {
    mock.timers.reset();
    lookup.mock.restore();
  }
});
