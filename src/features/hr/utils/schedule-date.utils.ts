// src/features/hr/utils/schedule-date.utils.ts

import type { RosterDateColumnDef } from "@/features/hr/types/schedules.type";

const WEEKDAY_SHORT_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTH_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatLocalIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseIsoDateParts(iso: string): Date {
  const [y, m, d] = iso.split("-").map((part) => Number(part));
  if (!y || !m || !d) return new Date();
  return new Date(y, m - 1, d);
}

export function getMondayIso(referenceIso?: string): string {
  const date = referenceIso ? parseIsoDateParts(referenceIso) : new Date();
  const day = date.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diffToMonday);
  return formatLocalIsoDate(date);
}

export function addDaysToIso(iso: string, days: number): string {
  const date = parseIsoDateParts(iso);
  date.setDate(date.getDate() + days);
  return formatLocalIsoDate(date);
}

export function buildRosterDateColumns(
  startDateIso: string,
  dayCount: number,
): RosterDateColumnDef[] {
  const result: RosterDateColumnDef[] = [];
  for (let i = 0; i < dayCount; i++) {
    const date = parseIsoDateParts(addDaysToIso(startDateIso, i));
    const dayOfWeek = date.getDay();
    result.push({
      date: formatLocalIsoDate(date),
      weekdayLabel: WEEKDAY_SHORT_ID[dayOfWeek],
      dayMonthLabel: `${date.getDate()} ${MONTH_SHORT_ID[date.getMonth()]}`,
      isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
    });
  }
  return result;
}

