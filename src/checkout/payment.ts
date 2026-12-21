export interface Order {
  id: string;
  totalCents: number;
}

declare const payments: {
  intents: { create(intent: { amount: number; currency: string; metadata: Record<string, string> }, options: { idempotencyKey: string }): Promise<{ id: string }> };
};

export function createIntent(order: Order) {
  return payments.intents.create(
    { amount: order.totalCents, currency: "usd", metadata: { order: order.id } },
    { idempotencyKey: order.id },
  );
}

export async function pay(order: Order) {
  await createIntent(order);
}
