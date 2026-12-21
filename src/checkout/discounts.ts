import type { Cart } from "./cart.ts";

export interface Code {
  code: string;
  appliesTo(cart: Cart): boolean;
  amount(cart: Cart): number;
}

export function bestDiscount(cart: Cart, codes: Code[]) {
  const valid = codes.filter((code) => code.appliesTo(cart));
  return valid.sort((a, b) => b.amount(cart) - a.amount(cart))[0] ?? null;
}
