// src/shared/utils/api/api-response.utils.ts

import { ApiError } from "@/shared/libs/api-client/api-error";
import {
  createPaginationMeta,
  type ApiResponse,
  type PaginatedParams,
  type PaginatedResponse,
} from "@/shared/types/common-response.type";

export function unwrapApiData<T>(response: ApiResponse<T> | T): T {
  if (
    response &&
    typeof response === "object" &&
    "data" in response &&
    "success" in response
  ) {
    return (response as ApiResponse<T>).data;
  }
  return response as T;
}

export function isConflictError(error: unknown): boolean {
  if (error instanceof ApiError) {
    return error.statusCode === 409 || error.code === "CONFLICT";
  }
  return false;
}

export function buildDummyPaginatedResponse<T>(
  items: T[],
  params?: PaginatedParams,
  searchPredicate?: (item: T, query: string) => boolean,
): PaginatedResponse<T> {
  const query = params?.search?.trim().toLowerCase() ?? "";
  let filtered = items;

  if (query && searchPredicate) {
    filtered = filtered.filter((item) => searchPredicate(item, query));
  }

  const page = Math.max(1, params?.page ?? 1);
  const pageSize = Math.max(1, params?.pageSize ?? 20);
  const totalItems = filtered.length;
  const startIndex = (page - 1) * pageSize;

  return {
    items: filtered.slice(startIndex, startIndex + pageSize),
    pagination: createPaginationMeta(page, pageSize, totalItems),
  };
}

export function createClientAuditStamp(actorName = "Demo Admin") {
  const now = new Date().toISOString();
  return {
    createdBy: "demo-admin",
    createdByName: actorName,
    createdAt: now,
    updatedBy: "demo-admin",
    updatedByName: actorName,
    updatedAt: now,
  };
}

export function generateTempId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

