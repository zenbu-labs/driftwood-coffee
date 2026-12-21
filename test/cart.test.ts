import assert from "node:assert/strict";
import { test } from "node:test";
import { subtotal } from "../src/checkout/cart.ts";

test("the subtotal adds each line's price times its quantity", () => {
  assert.equal(subtotal([{ sku: "morning", name: "Morning Blend", priceCents: 1200, quantity: 1 }, { sku: "dark", name: "Dark Roast", priceCents: 1200, quantity: 1 }]), 2400);
});
