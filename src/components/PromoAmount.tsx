"use client";

import { promoPrice, usePromoActive } from "@/lib/promo";

/** A price with the regular amount struck through and the promo price next to it. */
export default function PromoAmount({ amount }: { amount: string }) {
  const active = usePromoActive();
  if (!active) return <>{amount}</>;
  return (
    <>
      <s className="promoOld">{amount}</s>{" "}
      <span className="promoNew">{promoPrice(amount)}</span>
    </>
  );
}
