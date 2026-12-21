export function BackButton({ back }: { back(): void }) {
  return <button className="back" onClick={back}>Back to cart</button>;
}
