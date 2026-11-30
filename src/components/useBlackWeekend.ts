"use client";

import { useSyncExternalStore } from "react";
import { BLACK_WEEKEND_END, BLACK_WEEKEND_START } from "@/lib/blackWeekend";

const listeners = new Set<() => void>();
let timeout: number | undefined;

function refresh() {
  window.clearTimeout(timeout);
  const now = Date.now();
  const remaining = BLACK_WEEKEND_END - now;

  if (now < BLACK_WEEKEND_START) {
    timeout = window.setTimeout(refresh, Math.min(BLACK_WEEKEND_START - now, 2_147_483_647));
  } else if (remaining > 0) {
    timeout = window.setTimeout(refresh, remaining % 1000 || 1000);
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    refresh();
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    }
  };
}

function remainingSeconds() {
  const now = Date.now();
  return now < BLACK_WEEKEND_START ? 0 : Math.max(0, Math.ceil((BLACK_WEEKEND_END - now) / 1000));
}

export function useBlackWeekendSeconds() {
  return useSyncExternalStore(subscribe, remainingSeconds, () => 0);
}

export function useBlackWeekendActive() {
  return useSyncExternalStore(subscribe, () => remainingSeconds() > 0, () => false);
}
