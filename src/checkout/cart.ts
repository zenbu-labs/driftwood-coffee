export interface Item {
  sku: string;
  name: string;
  priceCents: number;
  quantity: number;
}

export interface Cart {
  id: string;
  items: Item[];
  codes: string[];
  discountCents: number;
  taxCents: number;
  shippingCents: number;
  subscription: boolean;
}

export const subtotal = (items: Item[]) => items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
