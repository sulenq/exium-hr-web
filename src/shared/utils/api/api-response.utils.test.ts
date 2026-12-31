// src/shared/utils/api/api-response.utils.test.ts

import { ApiError } from "@/shared/libs/api-client/api-error";
import {
  buildDummyPaginatedResponse,
  isConflictError,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { describe, expect, it } from "vitest";

describe("api-response.utils", () => {
  it("unwraps ApiResponse envelopes and passes raw values through", () => {
    expect(
      unwrapApiData({
        success: true,
        message: "ok",
        data: { id: "1" },
        timestamp: "2026-12-31T00:00:00Z",
      }),
    ).toEqual({ id: "1" });
    expect(unwrapApiData({ id: "raw" })).toEqual({ id: "raw" });
  });

  it("detects 409 conflict errors by statusCode or code", () => {
    expect(isConflictError(new ApiError("conflict", 409))).toBe(true);
    expect(isConflictError(new ApiError("conflict", 400, "CONFLICT"))).toBe(
      true,
    );
    expect(isConflictError(new ApiError("bad", 400))).toBe(false);
    expect(isConflictError(new Error("generic"))).toBe(false);
  });

  it("paginates and filters dummy items accurately", () => {
    const items = [
      { id: "1", name: "Alya" },
      { id: "2", name: "Budi" },
      { id: "3", name: "Citra" },
    ];
    const paged = buildDummyPaginatedResponse(
      items,
      { page: 2, pageSize: 2 },
      (i, q) => i.name.toLowerCase().includes(q),
    );
    expect(paged.items).toEqual([{ id: "3", name: "Citra" }]);
    expect(paged.pagination.totalItems).toBe(3);
    expect(paged.pagination.totalPages).toBe(2);
    expect(paged.pagination.hasPrevPage).toBe(true);
    expect(paged.pagination.hasNextPage).toBe(false);

    const searched = buildDummyPaginatedResponse(
      items,
      { search: "bud" },
      (i, q) => i.name.toLowerCase().includes(q),
    );
    expect(searched.items).toEqual([{ id: "2", name: "Budi" }]);
  });
});
