import { useSyncExternalStore } from "react";
import { numericPrice } from "@/lib/prices";

/** Christmas promotion: code, discount and end time (Polish time). */
export const PROMO_CODE = "CHRISTMAS15";
export const PROMO_PERCENT = 15;
export const PROMO_ENDS = new Date("2026-12-27T23:59:59+01:00").getTime();

/** Apply the promo discount to a formatted PAPI price such as "12 zł", "€5.50" or "$9.70". */
export function promoPrice(formatted: string): string {
  const value = numericPrice(formatted);
  if (!Number.isFinite(value)) return formatted;
  const match = formatted.match(/\d[\d\s.,]*\d|\d/);
  if (!match) return formatted;
  const discounted = (Math.round(value * (100 - PROMO_PERCENT)) / 100).toFixed(2);
  const usesComma = /\d,\d{1,2}$/.test(match[0]);
  return formatted.replace(match[0], usesComma ? discounted.replace(".", ",") : discounted);
}

const noop = () => () => {};

/**
 * True while the promotion runs. Static HTML is rendered as active; once the end time has
 * passed the browser re-renders without the discount.
 */
export function usePromoActive(): boolean {
  return useSyncExternalStore(noop, () => Date.now() < PROMO_ENDS, () => true);
}
