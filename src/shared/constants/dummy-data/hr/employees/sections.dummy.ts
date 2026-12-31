// src/shared/constants/dummy-data/hr/employees/sections.dummy.ts

import type {
  EmployeeSectionKey,
  EmployeeSectionSeed,
} from "@/features/hr/types/employees.type";

export const DUMMY_EMPLOYEE_SECTIONS: Record<
  Exclude<EmployeeSectionKey, "profile">,
  EmployeeSectionSeed
> = {
  employment: {
    summary: [
      { label: "Status Kerja", value: "PKWTT", colorPalette: "green" },
      { label: "Masa Kerja", value: "2 Thn 9 Bln" },
    ],
    items: [
      {
        id: "emp-sec-employment-1",
        title: "Penempatan Aktif",
        subtitle: "Kontrak Tetap • Kantor Pusat",
        badgeLabel: "Aktif",
        badgeColorPalette: "green",
        fields: [
          { label: "Tanggal Bergabung", value: "01 Apr 2024" },
          { label: "Unit / Departemen", value: "People Operations" },
          { label: "Jabatan & Grade", value: "HR Manager • Grade 6" },
          { label: "Atasan Langsung", value: "Bambang Wijaya (VP People)" },
          { label: "Lokasi Kerja / Site", value: "Kantor Pusat Jakarta" },
          {
            label: "Nomor SK Pengangkatan",
            value: "SK/HR/2024/041",
            mono: true,
            copyable: true,
          },
        ],
      },
      {
        id: "emp-sec-employment-2",
        title: "Kebijakan Kerja & Payroll",
        subtitle: "Aturan aktif karyawan",
        fields: [
          { label: "Jadwal Kerja", value: "Non-Shift (Sen – Jum)" },
          { label: "Skema Lembur", value: "PP 35/2021 Standar" },
          { label: "Struktur Gaji", value: "Manajerial Grade 6" },
          { label: "Jadwal Penggajian", value: "Bulanan (Tgl 25)" },
          { label: "Status PTKP", value: "TK/0" },
        ],
      },
    ],
  },
  attendance: {
    summary: [
      { label: "Hadir Bulan Ini", value: "19 / 20", colorPalette: "green" },
      {
        label: "Keterlambatan",
        value: "1 kali (8 mnt)",
        colorPalette: "orange",
      },
    ],
    items: [
      {
        id: "emp-sec-att-1",
        title: "Senin, 28 Des 2026",
        subtitle: "Shift Pagi • 08:00 – 16:00",
        badgeLabel: "Tepat Waktu",
        badgeColorPalette: "green",
        fields: [
          { label: "Clock In", value: "07:54 WIB" },
          { label: "Clock Out", value: "16:12 WIB" },
          { label: "Lokasi Check-in", value: "Kantor Pusat (Dalam Radius)" },
        ],
      },
      {
        id: "emp-sec-att-2",
        title: "Minggu, 27 Des 2026",
        subtitle: "Libur Terjadwal",
        badgeLabel: "Off",
        badgeColorPalette: "neutral",
        fields: [{ label: "Keterangan", value: "Hari istirahat mingguan" }],
      },
      {
        id: "emp-sec-att-3",
        title: "Sabtu, 26 Des 2026",
        subtitle: "Shift Pagi • 08:00 – 16:00",
        badgeLabel: "Terlambat",
        badgeColorPalette: "orange",
        fields: [
          { label: "Clock In", value: "08:08 WIB (+8 menit)" },
          { label: "Clock Out", value: "16:05 WIB" },
          { label: "Lokasi Check-in", value: "Kantor Pusat (Dalam Radius)" },
        ],
      },
    ],
  },
  leave: {
    summary: [
      { label: "Sisa Cuti Tahunan", value: "8 hari", colorPalette: "green" },
      { label: "Terpakai (2026)", value: "4 / 12 hari" },
    ],
    items: [
      {
        id: "emp-sec-leave-1",
        title: "Cuti Tahunan",
        subtitle: "20 – 21 Nov 2026 (2 hari)",
        badgeLabel: "Disetujui",
        badgeColorPalette: "green",
        fields: [
          { label: "Alasan", value: "Keperluan keluarga di Bandung" },
          { label: "Disetujui oleh", value: "Bambang Wijaya" },
          { label: "Tanggal Pengajuan", value: "10 Nov 2026" },
        ],
      },
      {
        id: "emp-sec-leave-2",
        title: "Izin Sakit",
        subtitle: "04 Sep 2026 (1 hari)",
        badgeLabel: "Disetujui",
        badgeColorPalette: "green",
        fields: [
          { label: "Lampiran", value: "Surat keterangan dokter tersedia" },
          { label: "Disetujui oleh", value: "Bambang Wijaya" },
        ],
      },
      {
        id: "emp-sec-leave-3",
        title: "Cuti Tahunan",
        subtitle: "15 Jan 2027 (1 hari)",
        badgeLabel: "Menunggu",
        badgeColorPalette: "orange",
        fields: [
          { label: "Alasan", value: "Urusan administrasi pribadi" },
          { label: "Menunggu Persetujuan", value: "Atasan Langsung" },
        ],
      },
    ],
  },
  overtime: {
    summary: [
      { label: "Total Jam (Des)", value: "6,5 jam" },
      { label: "SPL Disetujui", value: "2 pengajuan", colorPalette: "green" },
    ],
    items: [
      {
        id: "emp-sec-ot-1",
        title: "22 Des 2026 • 17:00 – 20:30",
        subtitle: "3,5 jam • Lembur Hari Kerja",
        badgeLabel: "Disetujui",
        badgeColorPalette: "green",
        fields: [
          { label: "Nomor SPL", value: "SPL/2026/12/044", mono: true },
          {
            label: "Kegiatan",
            value: "Finalisasi tutup buku payroll Desember",
          },
          { label: "Estimasi Tarif", value: "Rp 245.000" },
        ],
      },
      {
        id: "emp-sec-ot-2",
        title: "14 Des 2026 • 17:00 – 20:00",
        subtitle: "3,0 jam • Lembur Hari Kerja",
        badgeLabel: "Menunggu",
        badgeColorPalette: "orange",
        fields: [
          { label: "Nomor SPL", value: "SPL/2026/12/028", mono: true },
          { label: "Kegiatan", value: "Rekonsiliasi data BPJS tahunan" },
        ],
      },
    ],
  },
  payroll: {
    summary: [
      {
        label: "Gaji Bersih Terakhir",
        value: "Rp 14.850.000",
        colorPalette: "green",
      },
      { label: "Periode Aktif", value: "Desember 2026" },
    ],
    items: [
      {
        id: "emp-sec-pay-1",
        title: "Slip Gaji — Desember 2026",
        subtitle: "Dibayarkan 25 Des 2026",
        badgeLabel: "Terbayar",
        badgeColorPalette: "green",
        fields: [
          { label: "Gaji Pokok", value: "Rp 12.500.000" },
          { label: "Tunjangan Jabatan & Makan", value: "Rp 3.200.000" },
          { label: "Potongan BPJS & PPh 21", value: "- Rp 850.000" },
          { label: "Take Home Pay", value: "Rp 14.850.000" },
        ],
      },
      {
        id: "emp-sec-pay-2",
        title: "BPJS & Pajak (1721-A1)",
        subtitle: "Tahun Pajak 2026",
        fields: [
          {
            label: "BPJS Kesehatan",
            value: "0001849201122",
            mono: true,
            copyable: true,
          },
          {
            label: "BPJS Ketenagakerjaan",
            value: "24011890211",
            mono: true,
            copyable: true,
          },
          { label: "Status PTKP", value: "TK/0" },
        ],
      },
    ],
  },
  documents: {
    summary: [
      { label: "Dokumen Wajib", value: "8 / 9", colorPalette: "green" },
      { label: "Perlu Verifikasi", value: "1 berkas", colorPalette: "orange" },
    ],
    items: [
      {
        id: "emp-sec-doc-1",
        title: "Perjanjian Kerja (PKWTT)",
        subtitle: "SK-PKWTT-2024-041.pdf • 1,2 MB",
        badgeLabel: "Terverifikasi",
        badgeColorPalette: "green",
        fields: [
          { label: "Masa Berlaku", value: "Permanen" },
          { label: "Diverifikasi oleh", value: "Legal & HR Ops" },
          { label: "Diperbarui", value: "02 Apr 2024" },
        ],
      },
      {
        id: "emp-sec-doc-2",
        title: "KTP Elektronik",
        subtitle: "ktp-terbaru-2026.jpg • 640 KB",
        badgeLabel: "Perlu Verifikasi",
        badgeColorPalette: "orange",
        fields: [
          { label: "Diunggah oleh", value: "Karyawan (ESS)" },
          { label: "Catatan", value: "Pembaruan alamat domisili" },
        ],
      },
      {
        id: "emp-sec-doc-3",
        title: "Kartu Keluarga",
        subtitle: "kk-2025.pdf • 880 KB",
        badgeLabel: "Terverifikasi",
        badgeColorPalette: "green",
        fields: [
          { label: "Diverifikasi oleh", value: "HR Admin" },
          { label: "Diperbarui", value: "12 Jan 2025" },
        ],
      },
    ],
  },
  reimbursements: {
    summary: [
      { label: "Total Klaim (2026)", value: "Rp 2.450.000" },
      { label: "Menunggu Cair", value: "Rp 350.000", colorPalette: "orange" },
    ],
    items: [
      {
        id: "emp-sec-reimb-1",
        title: "Klaim Medis — Rawat Jalan",
        subtitle: "18 Des 2026 • Klinik Medika",
        badgeLabel: "Menunggu",
        badgeColorPalette: "orange",
        fields: [
          { label: "Nominal", value: "Rp 350.000" },
          { label: "Bukti Kwitansi", value: "kwitansi-medis-des26.jpg" },
        ],
      },
      {
        id: "emp-sec-reimb-2",
        title: "Perjalanan Dinas (SPPD) — Bandung",
        subtitle: "03 – 04 Nov 2026 • Audit Site",
        badgeLabel: "Dicairkan",
        badgeColorPalette: "green",
        fields: [
          { label: "Nominal", value: "Rp 1.250.000" },
          { label: "Nomor SPPD", value: "SPPD/2026/11/019", mono: true },
        ],
      },
    ],
  },
  loans: {
    summary: [
      { label: "Sisa Pinjaman", value: "Rp 1.500.000", colorPalette: "orange" },
      { label: "Cicilan / Bulan", value: "Rp 500.000" },
    ],
    items: [
      {
        id: "emp-sec-loan-1",
        title: "Kas Bon Operasional",
        subtitle: "Tenor 6 bulan • Mulai Okt 2026",
        badgeLabel: "Berjalan",
        badgeColorPalette: "orange",
        fields: [
          { label: "Total Pinjaman", value: "Rp 3.000.000" },
          { label: "Cicilan Berjalan", value: "3 / 6 bulan" },
          { label: "Sisa Pokok", value: "Rp 1.500.000" },
          { label: "Potongan Otomatis", value: "Payroll Bulanan (Tgl 25)" },
        ],
      },
    ],
  },
  performance: {
    summary: [
      { label: "Skor KPI (Q4 2026)", value: "91 / 100", colorPalette: "green" },
      { label: "Surat Peringatan", value: "Tidak ada" },
    ],
    items: [
      {
        id: "emp-sec-perf-1",
        title: "Evaluasi Kinerja Semester II 2026",
        subtitle: "Penilai: Bambang Wijaya (VP People)",
        badgeLabel: "Sangat Baik",
        badgeColorPalette: "green",
        fields: [
          { label: "Skor Akhir", value: "91 / 100 (Grade A)" },
          { label: "Kehadiran & Disiplin", value: "96%" },
          {
            label: "Catatan Evaluator",
            value:
              "Konsisten memenuhi target SLA rekrutmen dan payroll tepat waktu.",
          },
        ],
      },
      {
        id: "emp-sec-perf-2",
        title: "Catatan Disiplin",
        subtitle: "Riwayat teguran & SP",
        badgeLabel: "Bersih",
        badgeColorPalette: "green",
        fields: [
          { label: "Status Aktif", value: "Tidak ada SP aktif" },
          { label: "Apresiasi", value: "Best Team Ops Q2 2026" },
        ],
      },
    ],
  },
  career: {
    summary: [
      { label: "Total Pergerakan", value: "3 riwayat" },
      { label: "Grade Saat Ini", value: "Grade 6" },
    ],
    items: [
      {
        id: "emp-sec-career-1",
        title: "Promosi — HR Manager",
        subtitle: "Efektif 01 Jan 2026",
        badgeLabel: "Promosi",
        badgeColorPalette: "green",
        fields: [
          {
            label: "Posisi Sebelumnya",
            value: "Senior HR Specialist (Grade 5)",
          },
          { label: "Posisi Baru", value: "HR Manager (Grade 6)" },
          { label: "Nomor SK", value: "SK/DIR/2026/003", mono: true },
        ],
      },
      {
        id: "emp-sec-career-2",
        title: "Pengangkatan Karyawan Tetap",
        subtitle: "Efektif 01 Apr 2025",
        badgeLabel: "PKWTT",
        badgeColorPalette: "blue",
        fields: [
          { label: "Unit", value: "People Operations • Kantor Pusat" },
          { label: "Nomor SK", value: "SK/HR/2025/028", mono: true },
        ],
      },
      {
        id: "emp-sec-career-3",
        title: "Masuk Kerja — Senior HR Specialist",
        subtitle: "Efektif 01 Apr 2024",
        badgeLabel: "Onboarding",
        badgeColorPalette: "neutral",
        fields: [
          { label: "Status Awal", value: "PKWT (12 bulan)" },
          { label: "Cabang", value: "Kantor Pusat Jakarta" },
        ],
      },
    ],
  },
  licenses: {
    summary: [
      { label: "Sertifikat Aktif", value: "2 aktif", colorPalette: "green" },
      {
        label: "Akan Kedaluwarsa",
        value: "1 (< 90 hari)",
        colorPalette: "orange",
      },
    ],
    items: [
      {
        id: "emp-sec-lic-1",
        title: "Certified HR Manager (CHRM)",
        subtitle: "LSP Manajemen SDM • Terbit Mar 2025",
        badgeLabel: "Aktif",
        badgeColorPalette: "green",
        fields: [
          {
            label: "Nomor Lisensi",
            value: "CHRM-2025-88210",
            mono: true,
            copyable: true,
          },
          { label: "Berlaku Sampai", value: "Mar 2028" },
        ],
      },
      {
        id: "emp-sec-lic-2",
        title: "Sertifikasi Ahli K3 Umum",
        subtitle: "Kemnaker RI • Terbit Feb 2024",
        badgeLabel: "Segera Expired",
        badgeColorPalette: "orange",
        fields: [
          {
            label: "Nomor Lisensi",
            value: "K3U-2024-11092",
            mono: true,
            copyable: true,
          },
          { label: "Berlaku Sampai", value: "Feb 2027 (Perlu perpanjangan)" },
        ],
      },
    ],
  },
  family: {
    summary: [
      { label: "Jumlah Tanggungan", value: "2 orang" },
      { label: "Kontak Darurat", value: "1 terdaftar", colorPalette: "green" },
    ],
    items: [
      {
        id: "emp-sec-fam-1",
        title: "Raka Pratama",
        subtitle: "Pasangan (Suami)",
        badgeLabel: "Kontak Darurat",
        badgeColorPalette: "red",
        fields: [
          { label: "Telepon", value: "0812-8899-4411", copyable: true },
          { label: "Pekerjaan", value: "Arsitek" },
          { label: "Tanggal Lahir", value: "12 Agu 1993" },
        ],
      },
      {
        id: "emp-sec-fam-2",
        title: "Nadia Pratama",
        subtitle: "Anak Kandung",
        fields: [
          { label: "Tanggal Lahir", value: "03 Mei 2022" },
          { label: "Status BPJS", value: "Tertanggung aktif" },
        ],
      },
    ],
  },
  education: {
    summary: [
      { label: "Pendidikan Terakhir", value: "S1" },
      { label: "Bahasa", value: "ID, EN" },
    ],
    items: [
      {
        id: "emp-sec-edu-1",
        title: "Universitas Dian Nuswantoro",
        subtitle: "S1 • Teknik Informatika",
        badgeLabel: "Terakhir",
        badgeColorPalette: "blue",
        fields: [
          { label: "Periode Studi", value: "2014 – 2018" },
          { label: "IPK", value: "3,72" },
          { label: "Kota", value: "Semarang" },
        ],
      },
      {
        id: "emp-sec-edu-2",
        title: "Kompetensi & Keahlian",
        subtitle: "Profil keahlian terdata",
        fields: [
          {
            label: "Bidang Utama",
            value: "HR Operations, Industrial Relations, Payroll",
          },
          {
            label: "Bahasa",
            value: "Bahasa Indonesia (Aktif), English (Profesional)",
          },
        ],
      },
    ],
  },
  assets: {
    summary: [
      { label: "Aset Dipegang", value: "3 unit", colorPalette: "blue" },
      { label: "Perlu Servis", value: "0 unit" },
    ],
    items: [
      {
        id: "emp-sec-asset-1",
        title: "Laptop Lenovo ThinkPad T14",
        subtitle: "Diserahkan 01 Apr 2024",
        badgeLabel: "Aktif",
        badgeColorPalette: "green",
        fields: [
          {
            label: "Kode Aset",
            value: "AST-IT-2024-019",
            mono: true,
            copyable: true,
          },
          { label: "Nomor Seri", value: "PF4K92X1", mono: true },
          { label: "Kondisi", value: "Baik" },
        ],
      },
      {
        id: "emp-sec-asset-2",
        title: "Kartu Akses Gedung & Parkir",
        subtitle: "Diserahkan 01 Apr 2024",
        badgeLabel: "Aktif",
        badgeColorPalette: "green",
        fields: [
          { label: "Nomor Kartu", value: "ACC-HQ-0412", mono: true },
          { label: "Zona Akses", value: "Lantai 1 – 5, Ruang HR" },
        ],
      },
      {
        id: "emp-sec-asset-3",
        title: "Seragam & ID Card Karyawan",
        subtitle: "Diserahkan 01 Apr 2024",
        badgeLabel: "Aktif",
        badgeColorPalette: "green",
        fields: [
          { label: "Ukuran", value: "M" },
          { label: "Berita Acara", value: "BA/AST/2024/019" },
        ],
      },
    ],
  },
  activity: {
    summary: [
      { label: "Aktivitas 30 Hari", value: "12 log" },
      { label: "Terakhir Diubah", value: "Hari ini" },
    ],
    items: [
      {
        id: "emp-sec-act-1",
        title: "Pembaruan Dokumen KTP",
        subtitle: "29 Des 2026 • 10:14 WIB",
        badgeLabel: "Menunggu Verif",
        badgeColorPalette: "orange",
        fields: [
          { label: "Dilakukan oleh", value: "Karyawan (ESS Mobile)" },
          {
            label: "Keterangan",
            value: "Unggah ulang file KTP dengan alamat terbaru",
          },
        ],
      },
      {
        id: "emp-sec-act-2",
        title: "Persetujuan Cuti Tahunan",
        subtitle: "10 Nov 2026 • 14:32 WIB",
        badgeLabel: "Disetujui",
        badgeColorPalette: "green",
        fields: [
          { label: "Dilakukan oleh", value: "Bambang Wijaya (VP People)" },
          { label: "Keterangan", value: "Cuti 20 – 21 Nov 2026 disetujui" },
        ],
      },
      {
        id: "emp-sec-act-3",
        title: "Perubahan Rekening Payroll",
        subtitle: "02 Okt 2026 • 09:05 WIB",
        badgeLabel: "Tercatat",
        badgeColorPalette: "blue",
        fields: [
          { label: "Dilakukan oleh", value: "Demo Admin (HR Admin)" },
          {
            label: "Keterangan",
            value: "Verifikasi nomor rekening bank payroll selesai",
          },
        ],
      },
    ],
  },
};
