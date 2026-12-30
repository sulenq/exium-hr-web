// src/shared/constants/dummy-data/ess/requests/leave.dummy.ts

export const DUMMY_LEAVE_QUOTAS = [
  { label: "Cuti Tahunan", value: "8 hari", helper: "Dari kuota 12 hari" },
  { label: "Cuti Sakit", value: "2 hari", helper: "Digunakan tahun ini" },
  { label: "Menunggu Persetujuan", value: "1 pengajuan", helper: "Tahunan" },
] as const;

export const DUMMY_LEAVE_REQUESTS = [
  {
    id: "lv-1",
    type: "Cuti Tahunan",
    dateRange: "12 – 13 Jan 2027",
    days: 2,
    reason: "Urusan keluarga",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "lv-2",
    type: "Cuti Sakit",
    dateRange: "10 Des 2026",
    days: 1,
    reason: "Pemeriksaan dokter",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "lv-3",
    type: "Izin Keperluan Khusus",
    dateRange: "28 Nov 2026",
    days: 1,
    reason: "Acara pernikahan saudara",
    status: "Disetujui",
    colorPalette: "green",
  },
];
