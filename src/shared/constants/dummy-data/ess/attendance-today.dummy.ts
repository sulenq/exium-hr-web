// src/shared/constants/dummy-data/ess/attendance-today.dummy.ts

import type { AttendanceTodayState } from "@/features/ess/types/attendance-quick-action.type";

export const DUMMY_ATTENDANCE_TODAY: AttendanceTodayState = {
  status: "not_clocked_in",
  dateLabel: "Rab, 30 Des 2026",
  shiftName: "Shift Pagi",
  shiftStart: "08:00",
  shiftEnd: "16:00",
  locationName: "Kantor Pusat",
  withinGeofence: true,
  clockInTime: null,
  clockOutTime: null,
};

