// src/features/ess/utils/patrol-offline-queue.utils.test.ts

import {
  clearPatrolOfflineQueue,
  enqueuePatrolEvent,
  readPatrolOfflineQueue,
  removePatrolEvents,
} from "@/features/ess/utils/patrol-offline-queue.utils";
import { beforeEach, describe, expect, it } from "vitest";

const sampleEvent = (clientEventId: string) => ({
  clientEventId,
  checkpointId: "cp-1",
  qrCodeToken: "QR-CP-1",
  scannedAt: "2026-12-31T05:00:00Z",
  latitude: -6.2,
  longitude: 106.8,
});

describe("patrol-offline-queue.utils", () => {
  beforeEach(() => {
    clearPatrolOfflineQueue();
  });

  it("enqueues events and deduplicates duplicate clientEventId", () => {
    enqueuePatrolEvent(sampleEvent("ev-1"));
    enqueuePatrolEvent(sampleEvent("ev-1"));
    enqueuePatrolEvent(sampleEvent("ev-2"));

    const queue = readPatrolOfflineQueue();
    expect(queue).toHaveLength(2);
    expect(queue.map((e) => e.clientEventId)).toEqual(["ev-1", "ev-2"]);
  });

  it("removes synced events cleanly", () => {
    enqueuePatrolEvent(sampleEvent("ev-1"));
    enqueuePatrolEvent(sampleEvent("ev-2"));
    removePatrolEvents(["ev-1"]);

    expect(readPatrolOfflineQueue().map((e) => e.clientEventId)).toEqual([
      "ev-2",
    ]);
  });
});

