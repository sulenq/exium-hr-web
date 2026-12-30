// src/features/ess/types/attendance-quick-action.type.ts

export type AttendanceTodayStatus =
  "not_clocked_in" | "clocked_in" | "completed" | "day_off";

export type AttendanceTodayState = {
  status: AttendanceTodayStatus;
  dateLabel: string;
  shiftName: string;
  shiftStart: string;
  shiftEnd: string;
  locationName: string;
  withinGeofence: boolean;
  clockInTime: string | null;
  clockOutTime: string | null;
};

export type AttendanceQuickActionCardProps = {
  initialState?: AttendanceTodayState;
};
