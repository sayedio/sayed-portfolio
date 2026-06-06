"use client";

/**
 * Tiny id generator. Uses crypto.randomUUID when available, falls back to a
 * timestamp + random suffix so we never collide on devices without it.
 */
export function newId(prefix = "id"): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
