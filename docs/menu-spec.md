# Spesifikasi Detail Menu — HR Admin & ESS

Referensi terperinci seluruh menu pada aplikasi `exium-hr-web`: **route**, **permission**, **konten tampilan saat ini**, dan **action** (header, baris tabel, maupun catatan rancangan backend/form).

---

## Konvensi Umum

1. **Tombol Aksi Header vs Footer CTA**
   - Tombol create/submit pembuka di header (`PageTitle actions`) memakai `<Button primary={true} variant={"ghost"}>` (aksen tema primary, tanpa solid/gradient).
   - Tombol finalisasi di footer form/modal/card (`Save`, `Submit`, `Clock In`, `Sign In`, dsb.) memakai `<Button primary={true}>` (`solid`).
2. **Pemisahan `Pencairan THR & Bonus` vs `Kebijakan Insentif`**
   - **`Penggajian → Pencairan THR & Bonus`** (`/hr/payroll/thr-bonus`): transaksi/eksekusi pencairan per batch/event. Parameter regulasi THR (tanggal cut-off, basis komponen gaji, aturan prorata masa kerja ≥ 12 bulan vs < 12 bulan) dikonfigurasi langsung saat membuat batch THR.
   - **`Master Data → Kebijakan Insentif`** (`/hr/master/bonus-rules`): master aturan/formula otomatis berulang berbasis presensi, shift, atau KPI (contoh: insentif on-time Rp 200.000/bulan, insentif shift malam ≥ 12 hari, bonus KPI kuartal) yang dievaluasi saat `Run Payroll`.
3. **Pemisahan `Master Data` vs `Settings`**
   - `Master Data` berisi referensi & kebijakan bisnis HR.
   - `Settings` khusus akun & preferensi aplikasi (`Profil`, `Sesi Aktif`, `Privasi`, `Notifikasi`, `Tampilan`, `Bahasa`, `Regional & Format`, `Integrasi`, `Lanjutan`, `Dukungan`, `Tentang`).

### Peta 4 Lapis & Fase Implementasi

| Lapis                              | Peran                                                         | Contoh Menu                                                                                                                                  | Strategi Eksekusi                                                                                           |
| ---------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Lapis 1 — Master & Kebijakan**   | Aturan main (jarang berubah, diset di awal).                  | Cabang, Divisi, Jabatan, Status, Role, Approval, Shift, Libur, Tipe Cuti, Lembur, PTKP, Jadwal Payroll, Tabel Referensi, Kebijakan Insentif. | **Fase 1 (MVP)** kecuali `Kebijakan Insentif` (**Fase 2**).                                                 |
| **Lapis 2 — Transaksi & Approval** | Input harian dengan pola seragam `submit → approve/reject`.   | Presensi, Koreksi, Jadwal, Tukar Shift, Cuti, Lembur, Mutasi, Permintaan Ubah Data, Dokumen, Offboarding, Reimbursement, Dinas, Kas Bon.     | **Fase 1 (MVP)** untuk inti kehadiran/cuti/lembur; Reimbursement, Dinas, Kas Bon, Offboarding (**Fase 2**). |
| **Lapis 3 — Engine & Output**      | Membaca Lapis 1 + 2 menjadi hasil final, snapshot, & laporan. | Run Payroll, Riwayat & Slip, Pencairan THR & Bonus, BPJS & Pajak, Laporan, Audit Log.                                                        | **Fase 1 (MVP)** untuk inti payroll & slip; THR/Bonus, Pajak 1721-A1, Laporan lanjutan (**Fase 2**).        |
| **Lapis 4 — Opsional**             | Bisa dimatikan lewat _module flag_ per tenant.                | Diklat, Kinerja / KPI, Rekrutmen, Patroli & Checkpoint, Aset Perusahaan.                                                                     | **Opsional** (aktif saat klien membutuhkan).                                                                |

> Kerjakan per **vertical slice** (contoh: _Master Shift → Presensi → Koreksi → Lembur → Run Payroll → Slip Gaji_), bukan paralel semua menu sekaligus. Lihat prinsip lengkap di [blueprint.md](./blueprint.md#11-model-mental-4-lapis--strategi-vertical-slice).

### Peta 4 Lapis & Fase Implementasi

| Lapis                              | Peran                                                         | Contoh Menu                                                                                                                                  | Strategi Eksekusi                                                                                           |
| ---------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Lapis 1 — Master & Kebijakan**   | Aturan main (jarang berubah, diset di awal).                  | Cabang, Divisi, Jabatan, Status, Role, Approval, Shift, Libur, Tipe Cuti, Lembur, PTKP, Jadwal Payroll, Tabel Referensi, Kebijakan Insentif. | **Fase 1 (MVP)** kecuali `Kebijakan Insentif` (**Fase 2**).                                                 |
| **Lapis 2 — Transaksi & Approval** | Input harian dengan pola seragam `submit → approve/reject`.   | Presensi, Koreksi, Jadwal, Tukar Shift, Cuti, Lembur, Mutasi, Permintaan Ubah Data, Dokumen, Offboarding, Reimbursement, Dinas, Kas Bon.     | **Fase 1 (MVP)** untuk inti kehadiran/cuti/lembur; Reimbursement, Dinas, Kas Bon, Offboarding (**Fase 2**). |
| **Lapis 3 — Engine & Output**      | Membaca Lapis 1 + 2 menjadi hasil final, snapshot, & laporan. | Run Payroll, Riwayat & Slip, Pencairan THR & Bonus, BPJS & Pajak, Laporan, Audit Log.                                                        | **Fase 1 (MVP)** untuk inti payroll & slip; THR/Bonus, Pajak 1721-A1, Laporan lanjutan (**Fase 2**).        |
| **Lapis 4 — Opsional**             | Bisa dimatikan lewat _module flag_ per tenant.                | Diklat, Kinerja / KPI, Rekrutmen, Patroli & Checkpoint, Aset Perusahaan.                                                                     | **Opsional** (aktif saat klien membutuhkan).                                                                |

> Kerjakan per **vertical slice** (contoh: _Master Shift → Presensi → Koreksi → Lembur → Run Payroll → Slip Gaji_), bukan paralel semua menu sekaligus. Lihat prinsip lengkap di [blueprint.md](./blueprint.md#11-model-mental-4-lapis--strategi-vertical-slice).

---

## 1. HR Admin (`/hr/*`)

### 1.1 Dashboard _(Lapis 3 — Ringkasan · Fase 1 / MVP)_

| Menu          | Route           | Permission          | Konten Saat Ini                                                                                         | Action Saat Ini          |
| ------------- | --------------- | ------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------ |
| **Dashboard** | `/hr/dashboard` | `hr.dashboard.view` | Grid ringkasan modul HR (`HR_OVERVIEW_ITEMS`) berisi ikon, judul, dan deskripsi singkat operasional HR. | — _(read-only overview)_ |

---

### 1.2 Karyawan _(Lapis 2 — Data Induk & Transaksi · Fase 1 inti / Fase 2 lanjutan)_

| Menu                                | Route                           | Permission                        | Konten Saat Ini                                                                                                                             | Action Saat Ini                                                                       |
| ----------------------------------- | ------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Direktori Karyawan**              | `/hr/employees`                 | `hr.employee.view`                | `StatCard` ringkasan karyawan + `DataViewTable` kolom: `Karyawan`, `Jabatan`, `Divisi / Unit`, `Cabang`, `Status`.                          | Header: `Tambah Karyawan` (`ghost`). Baris: `Detail` (→ `/hr/employees/:id`), `Edit`. |
| **Detail Karyawan** _(non-sidebar)_ | `/hr/employees/$employeeId`     | `hr.employee.view`                | Ringkasan singkat karyawan (entry point sub-menu data lengkap).                                                                             | Header: `Kembali` (`outline`).                                                        |
| **Perubahan & Mutasi**              | `/hr/employees/changes`         | `hr.employee.change.view`         | `DataViewTable` riwayat perubahan jabatan/status/data; kolom: `Karyawan`, `Jenis Perubahan`, `Perubahan`, `Tanggal Efektif`, `Status`.      | — _(parent group dari Transfer & Permintaan Ubah Data)_                               |
| **↳ Transfer & Mutasi**             | `/hr/employees/transfers`       | `hr.employee.transfer.view`       | `DataViewTable` perpindahan unit/divisi/lokasi; kolom: `Karyawan`, `Unit Asal`, `Unit Tujuan`, `Tanggal Efektif`, `Status`.                 | Header: `Buat Mutasi` (`ghost`).                                                      |
| **↳ Permintaan Ubah Data**          | `/hr/employees/change-requests` | `hr.employee.change_request.view` | `DataViewTable` pengajuan perubahan data pribadi karyawan; kolom: `Karyawan`, `Data Diubah`, `Keterangan`, `Tanggal Pengajuan`, `Status`.   | Baris: `Setujui`, `Tolak`.                                                            |
| **Dokumen & Kontrak**               | `/hr/employees/documents`       | `hr.employee.document.view`       | `DataViewTable` arsip kontrak kerja, SK, dan dokumen kepatuhan; kolom: `Dokumen`, `Karyawan`, `Berlaku Sampai`, `Status`.                   | Header: `Unggah Dokumen` (`ghost`). Baris: `Unduh`.                                   |
| **Offboarding & Resign**            | `/hr/employees/offboarding`     | `hr.employee.offboarding.view`    | `DataViewTable` proses resign, habis kontrak, dan exit clearance; kolom: `Karyawan`, `Alasan`, `Hari Terakhir`, `Exit Clearance`, `Status`. | Header: `Proses Offboarding` (`ghost`).                                               |

---

### 1.3 Waktu & Kehadiran _(Lapis 2 — Transaksi & Approval · Fase 1 / MVP; Patroli = Lapis 4 Opsional)_

| Menu                       | Route                        | Permission                      | Konten Saat Ini                                                                                                                                               | Action Saat Ini                  |
| -------------------------- | ---------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| **Presensi**               | `/hr/attendance`             | `hr.attendance.view`            | `StatCard` ringkasan kehadiran harian + `DataViewTable` kolom: `Karyawan`, `Shift`, `Masuk`, `Pulang`, `Cabang`, `Status`.                                    | —                                |
| **↳ Log Presensi**         | `/hr/attendance/logs`        | `hr.attendance.view`            | `DataViewTable` catatan mentah clock-in/clock-out; kolom: `Karyawan`, `Tanggal`, `Masuk`, `Pulang`, `Durasi`, `Status`.                                       | —                                |
| **↳ Koreksi / Anulir**     | `/hr/attendance/corrections` | `hr.attendance.correction.view` | `DataViewTable` antrean koreksi absen/anulir; kolom: `Karyawan`, `Tanggal`, `Jenis`, `Keterangan`, `Status`.                                                  | Baris: `Setujui`, `Tolak`.       |
| **↳ Patroli & Checkpoint** | `/hr/attendance/patrol`      | `hr.attendance.patrol.view`     | `DataViewTable` monitoring check-in sekuensial petugas lapangan/satpam _(draft UI)_; kolom: `Petugas`, `Client Site`, `Rute Sekuensial`, `Progres`, `Status`. | —                                |
| **Jadwal & Shift**         | `/hr/schedules`              | `hr.schedule.view`              | `DataViewTable` penugasan jadwal kerja & pola shift unit; kolom: `Nama Jadwal`, `Jam Kerja`, `Hari Kerja`, `Karyawan`, `Status`.                              | Header: `Atur Jadwal` (`ghost`). |
| **↳ Roster / Kalender**    | `/hr/schedules/roster`       | `hr.schedule.view`              | `DataViewTable` distribusi shift harian lintas unit; kolom: `Tanggal`, `Shift Pagi`, `Shift Siang`, `Off / Libur`, `Status`.                                  | —                                |
| **↳ Tukar Shift**          | `/hr/schedules/swaps`        | `hr.schedule.swap.view`         | `DataViewTable` persetujuan tukar shift antar karyawan; kolom: `Pengaju`, `Pengganti`, `Tanggal`, `Perubahan`, `Status`.                                      | Baris: `Setujui`, `Tolak`.       |
| **Cuti & Izin**            | `/hr/leave`                  | `hr.leave.view`                 | `StatCard` ringkasan cuti/izin + `DataViewTable` kolom: `Karyawan`, `Jenis Cuti`, `Tanggal`, `Durasi`, `Status`.                                              | —                                |
| **↳ Pengajuan**            | `/hr/leave/requests`         | `hr.leave.request.view`         | `DataViewTable` antrean persetujuan cuti/izin; kolom: `Karyawan`, `Jenis Cuti`, `Tanggal`, `Durasi`, `Status`.                                                | Baris: `Setujui`, `Tolak`.       |
| **↳ Kuota Cuti**           | `/hr/leave/quotas`           | `hr.leave.quota.view`           | `DataViewTable` saldo cuti tahunan per karyawan; kolom: `Karyawan`, `Divisi`, `Terpakai`, `Sisa`, `Kuota`.                                                    | —                                |
| **Lembur**                 | `/hr/overtime`               | `hr.overtime.view`              | `DataViewTable` rekap & persetujuan jam lembur; kolom: `Karyawan`, `Tanggal`, `Jam Lembur`, `Durasi`, `Status`.                                               | Baris: `Setujui`, `Tolak`.       |

---

### 1.4 Penggajian _(Lapis 3 — Engine & Output + Lapis 2 Klaim · Fase 1 inti / Fase 2 lanjutan)_

| Menu                            | Route                    | Permission                  | Konten Saat Ini                                                                                                                           | Action Saat Ini                                                                                                                                                                                                      |
| ------------------------------- | ------------------------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Proses Payroll**              | `/hr/payroll`            | `hr.payroll.view`           | `StatCard` ringkasan payroll bulanan + `DataViewTable` kolom: `Periode`, `Karyawan`, `Total Netto`, `Tanggal Bayar`, `Status`.            | Header: `Jalankan Payroll` (`ghost`).                                                                                                                                                                                |
| **↳ Run Payroll**               | `/hr/payroll/runs`       | `hr.payroll.run`            | `DataViewTable` batch eksekusi dan validasi penggajian; kolom: `Batch / Periode`, `Cut-off`, `Karyawan`, `Status`.                        | Header: `Buat Run Baru` (`ghost`).                                                                                                                                                                                   |
| **↳ Riwayat & Slip**            | `/hr/payroll/history`    | `hr.payroll.view`           | `DataViewTable` arsip payroll dan distribusi slip; kolom: `Periode`, `Tanggal Bayar`, `Slip Terbit`, `Total Netto`, `Status`.             | Baris: `Unduh Rekap`.                                                                                                                                                                                                |
| **Pencairan THR & Bonus**       | `/hr/payroll/thr-bonus`  | `hr.payroll.thr.view`       | `DataViewTable` batch pencairan THR keagamaan & pembayaran bonus; kolom: `Program`, `Penerima`, `Jadwal Bayar`, `Status`.                 | Header: `Buat Program` (`ghost`). _Rencana form:_ jenis program (`THR` / `Bonus`), tanggal cut-off, basis komponen gaji, aturan prorata masa kerja (THR), daftar penerima, preview nominal, dan eksekusi/lock batch. |
| **Komponen & Skema** _(parent)_ | `/hr/payroll/components` | `hr.payroll.config.view`    | Mengarah ke `Komponen Gaji`.                                                                                                              | —                                                                                                                                                                                                                    |
| **↳ Komponen Gaji**             | `/hr/payroll/components` | `hr.payroll.config.view`    | `DataViewTable` komponen pendapatan, potongan, dan formula; kolom: `Nama Komponen`, `Kode`, `Skema Hitung`, `Tipe`.                       | Header: `Tambah Komponen` (`ghost`).                                                                                                                                                                                 |
| **↳ Struktur Gaji**             | `/hr/payroll/structures` | `hr.payroll.config.view`    | `DataViewTable` pengelompokan komponen gaji per grade/jabatan; kolom: `Nama Struktur`, `Komponen`, `Karyawan`.                            | Header: `Tambah Struktur` (`ghost`).                                                                                                                                                                                 |
| **Pinjaman & Potongan**         | `/hr/payroll/deductions` | `hr.payroll.deduction.view` | `DataViewTable` cicilan pinjaman, kasbon, dan potongan khusus; kolom: `Karyawan`, `Jenis Potongan`, `Cicilan`, `Nominal / Bln`, `Status`. | Header: `Tambah Potongan` (`ghost`).                                                                                                                                                                                 |
| **BPJS & Pajak (1721-A1)**      | `/hr/payroll/tax-bpjs`   | `hr.payroll.tax.view`       | `DataViewTable` iuran BPJS dan bukti potong tahunan; kolom: `Karyawan`, `NPWP`, `PPh 21 / Bln`, `BPJS`, `1721-A1`.                        | Baris: `Unduh 1721-A1`.                                                                                                                                                                                              |
| **Reimbursement**               | `/hr/reimbursements`     | `hr.reimbursement.view`     | `DataViewTable` antrean klaim biaya karyawan; kolom: `Karyawan`, `Kategori`, `Tanggal`, `Nominal`, `Status`.                              | Baris: `Setujui`, `Tolak`.                                                                                                                                                                                           |
| **Perjalanan Dinas**            | `/hr/business-trips`     | `hr.business_trip.view`     | `DataViewTable` persetujuan SPPD dan monitoring dinas; kolom: `Karyawan`, `Tujuan`, `Periode`, `Status`.                                  | Baris: `Setujui`, `Tolak`.                                                                                                                                                                                           |

---

### 1.5 Operasional & Sistem _(Campuran: Pengumuman Fase 1 · Audit Log Lapis 3 Fase 1 · Aset Lapis 4 Opsional)_

| Menu                       | Route               | Permission             | Konten Saat Ini                                                                                                                         | Action Saat Ini                     |
| -------------------------- | ------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Pengumuman & Broadcast** | `/hr/announcements` | `hr.announcement.view` | `DataViewTable` broadcast ke seluruh karyawan atau per site/divisi; kolom: `Judul Broadcast`, `Target`, `Waktu Kirim`, `Status`.        | Header: `Buat Broadcast` (`ghost`). |
| **Aset Perusahaan**        | `/hr/assets`        | `hr.asset.view`        | `DataViewTable` inventaris perangkat/seragam/HT & pemegangnya; kolom: `Kode Aset`, `Nama Aset`, `Pemegang / Site`, `Kondisi`, `Status`. | Header: `Tambah Aset` (`ghost`).    |
| **Audit Log**              | `/hr/audit-logs`    | `hr.audit_log.view`    | `DataViewTable` jejak aktivitas sensitif sistem; kolom: `Waktu`, `Pelaku`, `Modul`, `Aktivitas`, `Level`.                               | — _(read-only)_                     |

---

### 1.6 Laporan _(Lapis 3 — Output · Fase 2)_

| Menu                     | Route                        | Permission                  | Konten Saat Ini                                                                                               | Action Saat Ini                                   |
| ------------------------ | ---------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **Laporan**              | `/hr/reports`                | `hr.report.view`            | Hub/ringkasan akses cepat laporan operasional HR, kehadiran, dan penggajian.                                  | —                                                 |
| **↳ Laporan Kehadiran**  | `/hr/reports/attendance`     | `hr.report.attendance.view` | `DataViewTable` rekap bulanan kehadiran & keterlambatan; kolom: `Periode`, `Karyawan`, `Tingkat Hadir`.       | Header: `Ekspor CSV` (`outline`). Baris: `Unduh`. |
| **↳ Cuti & Lembur**      | `/hr/reports/leave-overtime` | `hr.report.leave.view`      | `DataViewTable` rekap penggunaan cuti & total jam lembur; kolom: `Periode`, `Cuti Disetujui`, `Total Lembur`. | Header: `Ekspor CSV` (`outline`). Baris: `Unduh`. |
| **↳ Penggajian & Pajak** | `/hr/reports/payroll-tax`    | `hr.report.payroll.view`    | `DataViewTable` ringkasan payroll, BPJS, dan PPh 21; kolom: `Periode`, `Total Netto`, `PPh 21`.               | Header: `Ekspor PDF` (`outline`). Baris: `Unduh`. |

---

### 1.7 Pengembangan _(Lapis 4 — Modul Opsional / Feature Flag)_

| Menu                    | Route                        | Permission            | Konten Saat Ini                                                                                                    | Action Saat Ini                      |
| ----------------------- | ---------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| **Diklat**              | `/hr/training`               | `hr.training.view`    | `DataViewTable` ringkasan program internal & eksternal; kolom: `Program`, `Jenis`, `Tanggal`, `Peserta`, `Status`. | Header: `Tambah Program` (`ghost`).  |
| **↳ Program Internal**  | `/hr/training/internal`      | `hr.training.view`    | `DataViewTable` pelatihan/workshop internal; kolom: `Program`, `Tanggal`, `Peserta`, `Status`.                     | Header: `Buat Program` (`ghost`).    |
| **↳ Program Eksternal** | `/hr/training/external`      | `hr.training.view`    | `DataViewTable` pelatihan/seminar/sertifikasi eksternal; kolom: `Program`, `Penyelenggara`, `Peserta`, `Status`.   | Header: `Ajukan Program` (`ghost`).  |
| **↳ Riwayat Diklat**    | `/hr/training/history`       | `hr.training.view`    | `DataViewTable` arsip keikutsertaan & kelulusan; kolom: `Karyawan`, `Program`, `Tanggal`, `Hasil`.                 | —                                    |
| **Kinerja / KPI**       | `/hr/performance`            | `hr.performance.view` | `DataViewTable` siklus penilaian & pencapaian target; kolom: `Siklus`, `Unit`, `Progres / Skor`, `Status`.         | —                                    |
| **Rekrutmen**           | `/hr/recruitment`            | `hr.recruitment.view` | `DataViewTable` ringkasan lowongan aktif & pipeline; kolom: `Posisi`, `Divisi`, `Pelamar`, `Status`.               | Header: `Buat Lowongan` (`ghost`).   |
| **↳ Lowongan**          | `/hr/recruitment/jobs`       | `hr.recruitment.view` | `DataViewTable` publikasi lowongan pekerjaan; kolom: `Lowongan`, `Lokasi`, `Tipe`, `Status`.                       | Header: `Tambah Lowongan` (`ghost`). |
| **↳ Kandidat**          | `/hr/recruitment/candidates` | `hr.recruitment.view` | `DataViewTable` daftar pelamar & tahapan seleksi; kolom: `Kandidat`, `Posisi Dilamar`, `Tanggal Lamar`, `Tahap`.   | —                                    |

---

### 1.8 Master Data _(Lapis 1 — Aturan Main & Kebijakan · Fase 1 inti; Kebijakan Insentif = Fase 2)_

#### Organisasi

| Menu                | Route                    | Permission           | Konten Saat Ini                                                                                         | Action Saat Ini                     |
| ------------------- | ------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Cabang & Lokasi** | `/hr/master/branches`    | `hr.master.org.view` | `DataViewTable` lokasi kerja & geofence presensi; kolom: `Nama Cabang`, `Kota`, `Radius GPS`, `Status`. | Header: `Tambah Cabang` (`ghost`).  |
| **Divisi / Unit**   | `/hr/master/departments` | `hr.master.org.view` | `DataViewTable` struktur divisi/unit; kolom: `Nama Divisi`, `Kepala Unit`, `Karyawan`.                  | Header: `Tambah Divisi` (`ghost`).  |
| **Jabatan & Grade** | `/hr/master/positions`   | `hr.master.org.view` | `DataViewTable` master jabatan, level, & grading; kolom: `Jabatan`, `Level`, `Grade`.                   | Header: `Tambah Jabatan` (`ghost`). |

#### Kepegawaian & Akses

| Menu                 | Route                            | Permission                | Konten Saat Ini                                                                                                | Action Saat Ini                     |
| -------------------- | -------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Status Karyawan**  | `/hr/master/employment-statuses` | `hr.master.employee.view` | `DataViewTable` referensi status hubungan kerja; kolom: `Status Kerja`, `Keterangan`, `Jumlah`.                | Header: `Tambah Status` (`ghost`).  |
| **Pendidikan**       | `/hr/master/educations`          | `hr.master.employee.view` | `DataViewTable` jenjang pendidikan terakhir; kolom: `Jenjang`, `Keterangan`.                                   | Header: `Tambah Jenjang` (`ghost`). |
| **Role & Hak Akses** | `/hr/master/roles`               | `hr.master.role.view`     | `DataViewTable` peran & permission pengguna; kolom: `Role`, `Hak Akses`, `Pengguna`.                           | Header: `Tambah Role` (`ghost`).    |
| **Alur Persetujuan** | `/hr/master/approvals`           | `hr.master.approval.view` | `DataViewTable` jenjang approval per jenis pengajuan; kolom: `Jenis Pengajuan`, `Alur Persetujuan`, `Jenjang`. | Header: `Tambah Alur` (`ghost`).    |

#### Kebijakan Waktu

| Menu                    | Route                          | Permission            | Konten Saat Ini                                                                                              | Action Saat Ini                       |
| ----------------------- | ------------------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| **Shift**               | `/hr/master/shifts`            | `hr.master.time.view` | `DataViewTable` definisi jam kerja shift; kolom: `Nama Shift`, `Mulai`, `Selesai`, `Istirahat`.              | Header: `Tambah Shift` (`ghost`).     |
| **Jam Kerja Non-Shift** | `/hr/master/non-shift-hours`   | `hr.master.time.view` | `DataViewTable` aturan jam kerja tetap non-shift; kolom: `Hari`, `Jam Kerja`, `Jam Istirahat`.               | Header: `Tambah Aturan` (`ghost`).    |
| **Hari Libur**          | `/hr/master/holidays`          | `hr.master.time.view` | `DataViewTable` libur nasional & cuti bersama; kolom: `Nama Hari Libur`, `Tanggal`, `Jenis`.                 | Header: `Tambah Libur` (`ghost`).     |
| **Tipe Cuti**           | `/hr/master/leave-types`       | `hr.master.time.view` | `DataViewTable` jenis cuti, kuota default, aturan pemotongan; kolom: `Tipe Cuti`, `Ketentuan`, `Kompensasi`. | Header: `Tambah Tipe` (`ghost`).      |
| **Kebijakan Lembur**    | `/hr/master/overtime-policies` | `hr.master.time.view` | `DataViewTable` aturan pengali upah lembur; kolom: `Kebijakan`, `Aturan Pengali`.                            | Header: `Tambah Kebijakan` (`ghost`). |

#### Penggajian & Pajak

| Menu                   | Route                          | Permission               | Konten Saat Ini                                                                                                                                                  | Action Saat Ini                                                                                                                                                   |
| ---------------------- | ------------------------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PTKP**               | `/hr/master/ptkp`              | `hr.master.payroll.view` | `DataViewTable` Penghasilan Tidak Kena Pajak (PPh 21); kolom: `Kode PTKP`, `Keterangan`, `Nominal / Tahun`.                                                      | Header: `Tambah PTKP` (`ghost`).                                                                                                                                  |
| **Jadwal Penggajian**  | `/hr/master/payroll-schedules` | `hr.master.payroll.view` | `DataViewTable` tanggal cut-off presensi & tanggal bayar; kolom: `Jadwal`, `Cut-off Presensi`, `Pembayaran`.                                                     | Header: `Tambah Jadwal` (`ghost`).                                                                                                                                |
| **Tabel Referensi**    | `/hr/master/lookup-tables`     | `hr.master.lookup.view`  | `DataViewTable` custom lookup table (`lookup_table_*`) untuk formula payroll/pajak; kolom: `Nama Tabel`, `Key Referensi`, `Jumlah Baris`, `Tipe`.                | Header: `Tambah Tabel` (`ghost`).                                                                                                                                 |
| **Kebijakan Insentif** | `/hr/master/bonus-rules`       | `hr.master.payroll.view` | `DataViewTable` aturan insentif otomatis berbasis presensi, shift, atau KPI; kolom: `Nama Aturan`, `Sumber`, `Nominal / Output`, `Cakupan`, `Periode`, `Status`. | Header: `Tambah Kebijakan` (`ghost`). Baris: `Ubah Formula`, `Aktif / Nonaktifkan`. _(Demo toast; rencana CRUD + integrasi `FormulaBuilder` saat `Run Payroll`.)_ |

---

## 2. ESS Karyawan (`/ess/*`)

### 2.1 Navigasi Inti _(Snackbar Mobile / Rail Desktop · Lapis 2 — Fase 1 / MVP)_

| Menu                                  | Route                | Konten Saat Ini                                                                                                                                                                                                         | Action Saat Ini                                                                                                          |
| ------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Beranda**                           | `/ess/home`          | `EssAttendanceCard` (status shift hari ini + quick clock-in/out), `SimpleGrid` `StatCard` ringkasan/KPI/bonus, `AnimatedGrid` layanan mandiri (`ESS_SERVICES`), dan `EssAnnouncementsCard` (daftar pengumuman terbaru). | Quick action Clock In/Out di card presensi; klik layanan menuju `/ess/home/*`; klik pengumuman menuju detail pengumuman. |
| **Presensi**                          | `/ess/attendance`    | Card status hari ini (jam masuk & radius lokasi), `StatCard` ringkasan kehadiran, dan `DataViewTable` riwayat presensi; kolom: `Tanggal`, `Shift`, `Masuk`, `Pulang`, `Durasi`, `Status`.                               | Tombol dinamis `Clock In` (`solid` primary) / `Clock Out` (`outline`).                                                   |
| **Jadwal Saya**                       | `/ess/schedules`     | `StatCard` ringkasan jadwal + `DataViewTable` jadwal shift mingguan; kolom: `Hari`, `Tanggal`, `Jam Kerja`, `Lokasi`, `Shift`.                                                                                          | — _(read-only)_                                                                                                          |
| **Notifikasi**                        | `/ess/notifications` | Daftar pembaruan terkait presensi, jadwal, pengajuan, dan penggajian.                                                                                                                                                   | —                                                                                                                        |
| **Profil Saya** _(dari Profile Menu)_ | `/ess/profile`       | Informasi akun dan data kepegawaian karyawan.                                                                                                                                                                           | — _(pengaturan akun/tampilan di overlay `Settings`)_                                                                     |

### 2.2 Layanan Mandiri di Bawah Beranda (`/ess/home/*` · _Fase 1 inti / Fase 2 klaim & kas bon / Patroli = Opsional_)

| Menu                     | Route                                     | Konten Saat Ini                                                                                                                                                     | Action Saat Ini                                         |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **Cuti & Izin**          | `/ess/home/leave`                         | `StatCard` saldo cuti + `DataViewTable` riwayat pengajuan; kolom: `Jenis Cuti`, `Tanggal`, `Durasi`, `Alasan`, `Status`.                                            | Header: `Ajukan Cuti` (`ghost`).                        |
| **Lembur**               | `/ess/home/overtime`                      | `StatCard` ringkasan lembur + `DataViewTable` riwayat; kolom: `Tanggal`, `Rentang Jam`, `Durasi`, `Keterangan`, `Status`.                                           | Header: `Ajukan Lembur` (`ghost`).                      |
| **Tukar Shift**          | `/ess/home/shift-swap`                    | `DataViewTable` riwayat tukar shift; kolom: `Tanggal`, `Rekan Pengganti`, `Shift Awal`, `Shift Pengganti`, `Status`.                                                | Header: `Ajukan Tukar Shift` (`ghost`).                 |
| **Reimbursement**        | `/ess/home/reimbursements`                | `DataViewTable` klaim biaya; kolom: `Tanggal`, `Kategori`, `Keterangan`, `Nominal`, `Status`.                                                                       | Header: `Ajukan Klaim` (`ghost`).                       |
| **Kas Bon**              | `/ess/home/cash-advance`                  | `StatCard` ringkasan kas bon + `DataViewTable` pengajuan & progres cicilan; kolom: `Tanggal`, `Keterangan`, `Nominal`, `Tenor`, `Potong Gaji`, `Progres`, `Status`. | Header: `Ajukan Kas Bon` (`ghost`).                     |
| **Perjalanan Dinas**     | `/ess/home/business-trips`                | `DataViewTable` riwayat SPPD; kolom: `Tujuan`, `Tanggal`, `Keperluan`, `Status`.                                                                                    | Header: `Ajukan SPPD` (`ghost`).                        |
| **Slip Gaji**            | `/ess/home/payslips`                      | `DataViewTable` riwayat slip gaji bulanan; kolom: `Periode`, `Tanggal Bayar`, `Gaji Bersih`, `Status`.                                                              | Baris: `Unduh PDF`.                                     |
| **BPJS & Pajak**         | `/ess/home/tax-documents`                 | `DataViewTable` bukti potong 1721-A1 & kartu BPJS; kolom: `Dokumen`, `Periode`, `Status`.                                                                           | Baris: `Unduh PDF`.                                     |
| **Dokumen**              | `/ess/home/documents`                     | `DataViewTable` kontrak kerja, SK, sertifikat pribadi; kolom: `Nama Dokumen`, `Kategori`, `Ukuran`, `Diperbarui`, `Status`.                                         | Baris: `Unduh`.                                         |
| **Patroli / Checkpoint** | `/ess/home/patrol`                        | `DataViewTable` daftar pos patroli berurutan _(draft UI, dukungan antrean offline)_; kolom: `Urutan`, `Checkpoint`, `Site / Klien`, `Waktu Scan`, `Status Sinkron`. | Baris: `Check-in Pos`.                                  |
| **Pengumuman**           | `/ess/home/announcements`                 | `DataViewTable` daftar pengumuman resmi; kolom: `Judul Pengumuman`, `Target`, `Tanggal`, `Kategori`.                                                                | Baris: `Baca` (→ detail).                               |
| **↳ Detail Pengumuman**  | `/ess/home/announcements/$announcementId` | Tampilan artikel/blog berisi judul, metadata, dan konten terstruktur (`paragraph`, `heading`, `list`).                                                              | `Kembali ke Pengumuman` (`ghost`), `Kembali` (`ghost`). |
