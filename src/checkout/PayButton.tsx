import { money } from "./money.ts";
import { pay, type Order } from "./payment.ts";

export function PayButton({ order }: { order: Order }) {
  return (
    <button className="pay" onClick={() => pay(order)}>
      Pay {money(order.totalCents)} and subscribe
    </button>
  );
}
