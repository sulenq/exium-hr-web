// src/shared/constants/dummy-data/ess/announcements.dummy.ts

export const DUMMY_ESS_ANNOUNCEMENTS_ITEMS = [
  {
    id: "an-1",
    title: "Jadwal Libur Tahun Baru 2027",
    date: "2026-12-28",
    dateLabel: "28 Des 2026",
    audience: "Seluruh Karyawan",
    tag: "Penting",
    colorPalette: "blue",
    author: "HR Operations",
    readTime: "2 mnt baca",
    excerpt:
      "Penyesuaian jam operasional dan ketentuan jadwal shift selama periode libur Tahun Baru 2027.",
    content: [
      {
        type: "paragraph",
        text: "Dalam rangka menyambut Tahun Baru 2027, operasional kantor pusat akan diliburkan mulai Kamis, 31 Desember 2026 pukul 12:00 WIB hingga Jumat, 1 Januari 2027.",
      },
      {
        type: "heading",
        text: "Ketentuan untuk Tim Shift & Client Site",
      },
      {
        type: "list",
        items: [
          "Karyawan non-shift kembali beroperasi normal pada Senin, 4 Januari 2027.",
          "Tim operasional & keamanan client site tetap mengikuti jadwal roster yang telah dipublikasikan.",
          "Kehadiran di hari libur nasional otomatis dihitung sebagai lembur hari libur sesuai kebijakan perusahaan.",
        ],
      },
      {
        type: "paragraph",
        text: "Apabila terdapat pertanyaan terkait penyesuaian shift atau pengajuan tukar shift, silakan hubungi koordinator unit masing-masing sebelum tanggal 30 Desember 2026.",
      },
    ],
  },
  {
    id: "an-2",
    title: "Pembaruan Kebijakan Klaim Medis",
    date: "2026-12-15",
    dateLabel: "15 Des 2026",
    audience: "Seluruh Karyawan",
    tag: "Info",
    colorPalette: "neutral",
    author: "People & Benefit",
    readTime: "3 mnt baca",
    excerpt:
      "Alur pengajuan reimbursement rawat jalan kini dapat dilakukan langsung melalui portal karyawan.",
    content: [
      {
        type: "paragraph",
        text: "Terhitung mulai 1 Januari 2027, seluruh pengajuan klaim medis rawat jalan dan kacamata wajib diunggah melalui menu Reimbursement di Portal Karyawan tanpa perlu menyerahkan kuitansi fisik ke meja HR.",
      },
      {
        type: "heading",
        text: "Dokumen yang Perlu Disiapkan",
      },
      {
        type: "list",
        items: [
          "Foto jelas atau PDF kuitansi resmi bermeterai/berstempel fasilitas kesehatan.",
          "Salinan resep obat atau ringkasan diagnosa dari dokter.",
          "Pengajuan maksimal dilakukan 14 hari kalender sejak tanggal transaksi.",
        ],
      },
      {
        type: "paragraph",
        text: "Pencairan klaim yang telah disetujui akan digabungkan ke periode penggajian terdekat atau transfer mingguan setiap hari Jumat.",
      },
    ],
  },
];
