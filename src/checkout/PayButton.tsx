import { useState } from "react";
import { money } from "./money.ts";
import { pay, type Order } from "./payment.ts";

export function PayButton({ order }: { order: Order }) {
  const [paying, setPaying] = useState(false);
  return (
    <button className="pay" disabled={paying} onClick={() => (setPaying(true), pay(order).finally(() => setPaying(false)))}>
      {paying ? "Paying…" : `Pay ${money(order.totalCents)} and subscribe`}
    </button>
  );
}
