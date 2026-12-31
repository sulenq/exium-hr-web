// src/features/hr/api/master/master-crud.api.ts

import { apiClient } from "@/shared/libs/api-client/api-client";
import type {
  ApiResponse,
  PaginatedParams,
  PaginatedResponse,
} from "@/shared/types/common-response.type";
import {
  buildDummyPaginatedResponse,
  createClientAuditStamp,
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export function createMasterCrudApi<
  TItem extends { id: string },
  TQuery extends PaginatedParams,
  TCreate,
  TUpdate,
>(config: {
  endpoint: string;
  idPrefix: string;
  initialDummyItems: TItem[];
  searchPredicate: (item: TItem, query: string) => boolean;
  filterPredicate?: (item: TItem, params?: TQuery) => boolean;
  mapCreateDummy: (payload: TCreate, id: string) => TItem;
  mapUpdateDummy: (existing: TItem, payload: TUpdate) => TItem;
}) {
  let localStore: TItem[] = [...config.initialDummyItems];

  return {
    list: async (
      params?: TQuery,
      signal?: AbortSignal,
    ): Promise<PaginatedResponse<TItem>> => {
      if (isDummyDataEnabled()) {
        const filtered = config.filterPredicate
          ? localStore.filter((item) => config.filterPredicate!(item, params))
          : localStore;
        return buildDummyPaginatedResponse(
          filtered,
          params,
          config.searchPredicate,
        );
      }

      const response = await apiClient.get<
        ApiResponse<PaginatedResponse<TItem>>
      >(config.endpoint, { params, signal });
      return unwrapApiData(response);
    },

    detail: async (id: string, signal?: AbortSignal): Promise<TItem> => {
      if (isDummyDataEnabled()) {
        const found = localStore.find((item) => item.id === id);
        if (!found) {
          throw new Error(`Data dengan ID ${id} tidak ditemukan.`);
        }
        return found;
      }

      const response = await apiClient.get<ApiResponse<TItem>>(
        `${config.endpoint}/${encodeURIComponent(id)}`,
        { signal },
      );
      return unwrapApiData(response);
    },

    create: async (payload: TCreate, signal?: AbortSignal): Promise<TItem> => {
      if (isDummyDataEnabled()) {
        const id = generateTempId(config.idPrefix);
        const created: TItem = {
          ...createClientAuditStamp(),
          ...config.mapCreateDummy(payload, id),
        };
        localStore = [created, ...localStore];
        return created;
      }

      const response = await apiClient.post<ApiResponse<TItem>>(
        config.endpoint,
        payload,
        { signal },
      );
      return unwrapApiData(response);
    },

    update: async (
      id: string,
      payload: TUpdate,
      signal?: AbortSignal,
    ): Promise<TItem> => {
      if (isDummyDataEnabled()) {
        let updated: TItem | undefined;
        localStore = localStore.map((item) => {
          if (item.id !== id) return item;
          updated = {
            ...config.mapUpdateDummy(item, payload),
            updatedBy: "demo-admin",
            updatedByName: "Demo Admin",
            updatedAt: new Date().toISOString(),
          };
          return updated;
        });
        if (!updated) {
          throw new Error(`Data dengan ID ${id} tidak ditemukan.`);
        }
        return updated;
      }

      const response = await apiClient.patch<ApiResponse<TItem>>(
        `${config.endpoint}/${encodeURIComponent(id)}`,
        payload,
        { signal },
      );
      return unwrapApiData(response);
    },

    remove: async (id: string, signal?: AbortSignal): Promise<void> => {
      if (isDummyDataEnabled()) {
        localStore = localStore.filter((item) => item.id !== id);
        return;
      }

      await apiClient.delete(`${config.endpoint}/${encodeURIComponent(id)}`, {
        signal,
      });
    },
  };
}

