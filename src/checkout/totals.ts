import { subtotal, type Cart } from "./cart.ts";
import { bestDiscount, type Code } from "./discounts.ts";

export function total(cart: Cart, codes: Code[]) {
  const discount = bestDiscount(cart, codes);
  return subtotal(cart.items) - (discount?.amount(cart) ?? 0) + cart.taxCents + cart.shippingCents;
}
