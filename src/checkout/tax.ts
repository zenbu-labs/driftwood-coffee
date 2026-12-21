import { subtotal, type Cart } from "./cart.ts";
import { rates } from "./rates.ts";

export interface Address {
  postalCode: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const cached = new Map<string, { rate: Promise<number>; at: number }>();

export async function taxFor(cart: Cart, address: Address) {
  const hit = cached.get(address.postalCode);
  if (!hit || Date.now() - hit.at > DAY_MS) cached.set(address.postalCode, { rate: rates.lookup(address.postalCode), at: Date.now() });
  const rate = await cached.get(address.postalCode)!.rate;
  return Math.round((subtotal(cart.items) - cart.discountCents) * rate);
}
