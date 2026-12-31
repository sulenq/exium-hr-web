// src/features/hr/hooks/use-announcements.query.ts

import { hrAnnouncementsService } from "@/features/hr/services/announcements.service";
import type {
  CreateHrAnnouncementPayload,
  HrAnnouncementQueryParams,
} from "@/features/hr/types/announcements.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useHrAnnouncementsQuery(params?: HrAnnouncementQueryParams) {
  return useQuery({
    queryKey: queryKeys.hr.announcements.list(
      params as Record<string, unknown>,
    ),
    queryFn: ({ signal }) => hrAnnouncementsService.list(params, signal),
  });
}

export function useCreateHrAnnouncementMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateHrAnnouncementPayload) =>
      hrAnnouncementsService.create(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.announcements.all });
    },
  });
}

export function usePublishHrAnnouncementMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => hrAnnouncementsService.publish(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.hr.announcements.all });
    },
  });
}

