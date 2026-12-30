// src/shared/constants/dummy-data/ess/notifications.dummy.ts

export const DUMMY_NOTIFICATION_ITEMS = [
  {
    id: "nt-1",
    title: "Slip gaji Desember 2026 sudah tersedia",
    description: "Anda dapat mengunduh slip gaji melalui menu Slip Gaji.",
    time: "2 jam lalu",
    unread: true,
  },
  {
    id: "nt-2",
    title: "Pengajuan lembur menunggu persetujuan",
    description: "Pengajuan lembur tanggal 29 Des 2026 sedang ditinjau atasan.",
    time: "Kemarin",
    unread: true,
  },
  {
    id: "nt-3",
    title: "Tukar shift disetujui",
    description: "Permintaan tukar shift dengan Dimas Saputra telah disetujui.",
    time: "12 Des 2026",
    unread: false,
  },
] as const;
