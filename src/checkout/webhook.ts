interface Event {
  type: string;
  data: { metadata: { order: string } };
}

declare const orders: { markPaid(id: string): Promise<void> };

export async function onWebhook(event: Event) {
  if (event.type !== "payment_intent.succeeded") return;
  await orders.markPaid(event.data.metadata.order);
}
