// src/features/ess/types/ess-api.type.ts

import type { AttendanceTodayState } from "@/features/ess/types/ess-attendance-card.type";
import type { StatSummaryItem } from "@/features/shared/types/stat-card.type";
import type { PaginatedParams } from "@/shared/types/common-response.type";

export type EssStatItem = StatSummaryItem;

export type EssAttendanceLogItem = {
  id: string;
  date: string;
  dateLabel: string;
  shift: string;
  clockIn: string;
  clockOut: string;
  durationMinutes: number;
  durationLabel: string;
  status: string;
  colorPalette: string;
};

export type EssClockPayload = {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  photoFileId?: string;
  notes?: string;
};

export type EssScheduleItem = {
  id: string;
  day: string;
  date: string;
  dateLabel: string;
  shift: string;
  hours: string;
  location: string;
  colorPalette: string;
};

export type EssPatrolCheckpointItem = {
  id: string;
  order: number;
  checkpoint: string;
  site: string;
  time: string;
  sync: string;
  colorPalette: string;
};

export type EssPatrolCheckInPayload = {
  clientEventId: string;
  checkpointId: string;
  qrCodeToken: string;
  scannedAt: string;
  latitude: number;
  longitude: number;
  photoFileId?: string;
  notes?: string;
};

export type EssPatrolSyncResult = {
  clientEventId: string;
  status: "synced" | "duplicate" | "rejected";
  reason?: string;
};

export type EssMandatoryDocumentItem = {
  id: string;
  slot: string;
  fileName: string;
  size: string;
  status: string;
  colorPalette: string;
  updatedBy: string;
  updatedAtLabel: string;
  reviewedBy: string;
  reviewedAtLabel: string;
  reviewNote: string;
};

export type EssPersonalDocumentItem = {
  id: string;
  name: string;
  size: string;
  sizeBytes: number;
  uploadedAtLabel: string;
};

export type EssPayslipItem = {
  id: string;
  period: string;
  paidAt: string;
  paidAtLabel: string;
  netSalary: number;
  netSalaryLabel: string;
  status: string;
  colorPalette: string;
};

export type EssAnnouncementBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type EssAnnouncementItem = {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  audience: string;
  tag: string;
  colorPalette: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: EssAnnouncementBlock[];
};

export type EssProfileField = {
  label: string;
  value: string;
};

export type EssHomeResponse = {
  today: AttendanceTodayState;
  stats: EssStatItem[];
  announcements: EssAnnouncementItem[];
};

export type EssAttendanceQueryParams = PaginatedParams & {
  month?: string;
};

export type EssScheduleQueryParams = {
  startDate?: string;
  endDate?: string;
};
