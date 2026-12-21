import { subtotal, type Cart } from "./cart.ts";
import { rates } from "./rates.ts";

export interface Address {
  postalCode: string;
}

export async function taxFor(cart: Cart, address: Address) {
  const rate = await rates.lookup(address.postalCode);
  return Math.round((subtotal(cart.items) - cart.discountCents) * rate);
}
