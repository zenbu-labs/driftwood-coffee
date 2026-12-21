import { subtotal, type Cart } from "./cart.ts";
import { rates } from "./rates.ts";

export interface Address {
  postalCode: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const cached = new Map<string, { rate: Promise<number>; at: number }>();

function lookup(postalCode: string) {
  const entry = { rate: rates.lookup(postalCode), at: Date.now() };
  cached.set(postalCode, entry);
  entry.rate.catch(() => {
    if (cached.get(postalCode) === entry) cached.delete(postalCode);
  });
  return entry;
}

export async function taxFor(cart: Cart, address: Address) {
  const hit = cached.get(address.postalCode);
  const entry = hit && Date.now() - hit.at <= DAY_MS ? hit : lookup(address.postalCode);
  const rate = await entry.rate;
  return Math.round((subtotal(cart.items) - cart.discountCents) * rate);
}
