// src/features/ess/utils/patrol-offline-queue.utils.ts

import type { EssPatrolCheckInPayload } from "@/features/ess/types/ess-api.type";

const STORAGE_KEY = "exium_ess_patrol_offline_queue_v1";

export function readPatrolOfflineQueue(): EssPatrolCheckInPayload[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EssPatrolCheckInPayload[]) : [];
  } catch {
    return [];
  }
}

export function enqueuePatrolEvent(
  event: EssPatrolCheckInPayload,
): EssPatrolCheckInPayload[] {
  const existing = readPatrolOfflineQueue();
  // Deduplicate by clientEventId to guarantee idempotency across retries
  if (existing.some((item) => item.clientEventId === event.clientEventId)) {
    return existing;
  }
  const next = [...existing, event];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function removePatrolEvents(
  clientEventIds: string[],
): EssPatrolCheckInPayload[] {
  const idSet = new Set(clientEventIds);
  const next = readPatrolOfflineQueue().filter(
    (item) => !idSet.has(item.clientEventId),
  );
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function clearPatrolOfflineQueue(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}

