# HRMS Base App — Architecture Blueprint & Principles

Dokumen ringkas untuk pegangan perencanaan produk, skema DB/API, dan eksekusi pengembangan HRMS modular berbasis repository `hrms-frontend` (Exium Design System).

---

## 1. Visi & Prinsip Utama

1. **Modular Base App:** Sistem inti harus ramping dan bisa dikonfigurasi per tenant/klien lewat _module flags_ (fitur tidak terpakai tidak muncul di sidebar maupun route).
2. **Quality Over Gimmicks:** Fokus pada keandalan kalkulasi, kecepatan UI, transparansi data, dan minim risiko human error — tanpa fitur pajangan/marketing gimmick.
3. **Siap Custom Feature Tanpa Merusak Core:** Jika satu klien butuh alur unik, fitur diisolasi di folder `custom/` dan masuk lewat registry/extension slot (dilarang `if (client === "X")` di dalam kode base).
4. **Vendor- & Hardware-Agnostic:** Siap menerima integrasi pihak ke-3 (mesin fingerprint/face scanner, bank disbursement, WA/email gateway, ERP/akuntansi, SSO, webhook) lewat adapter di backend dan UI konfigurasi/sync log generik di frontend.
5. **Single Source of Truth:** Setiap perubahan data karyawan (promosi/mutasi/resign) ber-`effective_from` dan langsung memengaruhi modul terkait (payroll, cuti, shift, akses) tanpa input ulang.
6. **Zero Silent Errors & Auditability:** Setiap kalkulasi kritis (payroll, pajak, lembur) punya live preview/breakdown, lock hasil otomatis, _delta comparison_ vs periode sebelumnya, dan snapshot immutable saat periode ditutup.

### 1.1 Model Mental 4 Lapis & Strategi _Vertical Slice_

HRMS terasa berat bukan karena kerumitan teknis, melainkan karena relasi antar-data dan regulasi. Untuk menjaga fokus, seluruh menu dibagi ke **4 lapis mental**:

```mermaid
flowchart LR
  L1["Lapis 1: Master & Kebijakan (Aturan Main)"] --> L2["Lapis 2: Transaksi & Approval (Input Harian)"]
  L1 --> L3["Lapis 3: Engine & Output (Payroll, Pajak, Laporan)"]
  L2 --> L3
  L4["Lapis 4: Modul Opsional (Feature Flag)"]
```

1. **Lapis 1 — Master Data & Kebijakan (Aturan Main):** jarang berubah, diset sekali di awal (cabang, divisi, jabatan, status, shift, tipe cuti, lembur, PTKP, jadwal payroll, tabel referensi, kebijakan insentif).
2. **Lapis 2 — Transaksi & Approval (Input Harian):** pola seragam `submit → approve/reject` (presensi, koreksi, jadwal/tukar shift, cuti, lembur, perubahan data, reimbursement, dinas, kas bon).
3. **Lapis 3 — Engine & Output (Kalkulasi & Arsip):** membaca Lapis 1 + Lapis 2 menjadi hasil yang dikunci/diarsipkan (`Run Payroll`, `Pencairan THR & Bonus`, `BPJS & Pajak`, `Riwayat & Slip`, `Laporan`, `Audit Log`).
4. **Lapis 4 — Modul Opsional (Feature Flag):** dapat dimatikan sampai klien membutuhkan (`Diklat`, `Kinerja / KPI`, `Rekrutmen`, `Patroli & Checkpoint`, `Aset Perusahaan`).

**Prinsip eksekusi — _Vertical Slice_:** jangan mengerjakan 30 menu sekaligus secara horizontal. Selesaikan satu alur utuh dari atas ke bawah (mis. _Master Shift → Presensi → Koreksi → Lembur → Run Payroll → Slip Gaji_), verifikasi relasi dan _edge case_ tanggal efektif (`effective_from`), baru pindah ke alur berikutnya.

---

## 2. Mindmap Modul

```mermaid
flowchart LR
  HRMS["Modular HRMS Base App"]

  HRMS --> CORE["1. Core (Default ON)"]
  CORE --> AUTH["Auth & Session (1 Auth, Switch App)"]
  CORE --> MASTER["Master Data & Kebijakan (Group Terpisah)"]
  MASTER --> ORG1["Organisasi: Cabang & Lokasi, Divisi/Unit, Jabatan & Grade"]
  MASTER --> ORG2["Kepegawaian & Akses: Status, Pendidikan, Role, Approval"]
  MASTER --> ORG3["Kebijakan Waktu: Shift, Non-Shift, Libur, Tipe Cuti, Lembur"]
  MASTER --> ORG4["Penggajian & Pajak: PTKP, Jadwal Payroll, Tabel Referensi, Kebijakan Insentif"]
  CORE --> EMP["Employee (Direktori, Mutasi, Dokumen)"]
  CORE --> ATT["Waktu & Kehadiran (Presensi, Jadwal, Cuti, Lembur)"]
  CORE --> PAY["Payroll & Formula Engine (Run Payroll, Pencairan THR & Bonus, Skema, Potongan)"]
  CORE --> RPT["Laporan (Kehadiran, Cuti/Lembur, Payroll/Pajak)"]
  CORE --> ESS["ESS Shell (/ess/* — Portal Karyawan Mobile-First)"]
  CORE --> SET["Settings (Khusus App & Akun)"]

  HRMS --> MOD["2. Optional Modules (Feature Flags)"]
  MOD --> TRN["Diklat (Internal, Eksternal, Riwayat)"]
  MOD --> PERF["Kinerja / KPI"]
  MOD --> REC["Rekrutmen (Lowongan, Kandidat)"]

  HRMS --> EXT["3. Extensibility & Integrations"]
  EXT --> CUST["Custom Client Features (src/features/custom/* via registry)"]
  EXT --> INT["3rd-Party API & Hardware Adapters"]
  INT --> INT1["Connected Hardware (Fingerprint / Face Scanner)"]
  INT --> INT2["API & Webhook + Sync Logs"]
  INT --> INT3["Bank Disbursement, WA/Email Gateway, ERP, SSO"]
```

---

## 3. Referensi Produk & Benchmark

| Sumber                                 | Prinsip / Pelajaran yang Diambil                                                                                                                                      |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HRMS Rumah Sakit (pengalaman real)** | _Stress-test_ domain tersulit: shift 24/7 & rotasi, _on-call_, kerja hari libur, tukar shift, jasa medis/uang jaga malam, dokumen ber-masa berlaku (STR/SIP/PKWT).    |
| **Mekari Talenta**                     | Kepatuhan & kebiasaan HR Indonesia: PPh 21 TER & Pasal 17, BPJS, `effective_from` pada tarif/kebijakan, penanda `F` + lock kolom hasil formula saat Run Payroll.      |
| **Frappe HR** _(open source)_          | Skema data bersih & battle-tested: `Salary Component` (formula-based), `Salary Structure` → di-assign ke karyawan, `Leave Allocation`, `Shift Type`, `Payroll Entry`. |
| **Gusto / Deel**                       | UX _Run Payroll_ yang tenang & aman: perbandingan _delta_ vs bulan lalu, review anomali sebelum finalisasi/lock, preview slip gaji.                                   |
| **Rippling**                           | _Employee Graph_: 1 mutasi karyawan (dengan tanggal efektif) mengalir otomatis ke seluruh modul tanpa duplikasi data.                                                 |
| **Linear**                             | Kualitas interaksi: UI cepat, tenang, _keyboard-first_, navigasi `ContextPanel` responsif tanpa noise visual.                                                         |

---

## 4. Arsitektur Modular Frontend

### 4.1 Struktur `src/features/` & Dual Shell (1 Repo, 1 Auth)

- **Core (default ON, tetap bisa di-toggle via flag jika dibutuhkan):** `auth`, `settings`, `organization`, `employee`, `attendance`, `leave`, `payroll`, `formula`, `master-data`, `reports`, `ess`
- **Modul opsional (feature flags):** `training`, `performance`, `recruitment`
- **Shared lintas fitur:** `features/shared/` (termasuk `HrAppShell`, `EssAppShell`, `EmployeeSelect`, badge status, filter umum)
- **Custom klien (opsional):** `features/custom/<feature-or-client>/` (mis. STR/SIP medis, spesialisasi dokter, koperasi — didaftarkan via registry/slot)
- **Dedicated Shells (berbasis `CommonAppShell2`) & Named Navs:**
  - **HR Admin (`/hr/*`):** `HrAppShell` + `HR_NAVS` (`hr.navs.ts`) + `HR_NAV_GROUPS` (`hr.nav-groups.ts`) + `HrNavKey`
  - **ESS Karyawan (`/ess/*`):** `EssAppShell` + `ESS_NAVS` (`ess.navs.ts`) + `ESS_NAV_GROUPS` (`ess.nav-groups.ts`) + `EssNavKey`
  - 1 sesi auth yang sama; user dengan akses HR Admin dapat switch antar `/hr` dan `/ess` tanpa login ulang.
- **Konvensi Data Layer (WAJIB):** setiap fitur wajib memisahkan file **`.api`** (HTTP endpoint & raw response) dan **`.service`** (query/mutation, mapping, cache invalidation, fallback) — dilarang digabung dalam 1 file.
- **Pemisahan `Master Data` vs `Settings`:** `Master Data` adalah group tersendiri di sidebar utama `HR_NAV_GROUPS`; `Settings` khusus pengaturan aplikasi & akun (`Profil`, `Sesi Aktif`, `Privasi`, `Notifikasi`, `Tampilan`, `Bahasa`, `Regional & Format`, `Integrasi`, `Lanjutan`, `Dukungan`, `Tentang`).
- **Spesifikasi Detail Per Menu:** Lihat [menu-spec.md](./menu-spec.md) untuk daftar lengkap seluruh menu HR Admin & ESS beserta route, permission, konten, dan action masing-masing.

### 4.2 Aturan Ketergantungan

- `src/design-system/` **dilarang** import dari `src/features/`.
- Antar-modul hanya boleh berkomunikasi melalui public API (`index.ts`, service/query bersama, atau kontrak variabel/lookup di `FormulaBuilder`) — bukan import file internal modul lain.
- Sidebar dan route guard membaca _module flags_ dari config tenant/session API.
- _Extension points_ memakai pola registry/slot (misalnya tab profil karyawan: tab core + tab tambahan dari modul aktif/custom).

### 4.3 Integrasi Pihak ke-3 & Hardware

- Fondasi UI sudah tersedia di `src/features/settings/pages/integration/` (`connected-hardware`, `api-webhook`, `active-session`).
- Frontend tetap _vendor-agnostic_: cukup kelola daftar device/integrasi, kredensial/endpoint, status koneksi, tombol _Test / Sync_, dan log webhook/sync.
- Protokol spesifik vendor (mesin absensi, bank API, WA/email gateway, ERP, SSO) diisolasi di belakang adapter backend.

---

## 5. Keputusan Desain yang Sudah Dikunci

### 5.1 Direct Policy Assignment (Bukan Rule Eligibility Kompleks)

- **Tidak perlu** mengisi rumus di form Tambah Karyawan.
- Di MVP–menengah, **hindari** rule eligibility dinamis dengan `priority` / _first-match_ karena rawan bentrok dan sulit di-debug.
- Setiap karyawan di-pair ke **1 skema aktif per modul** (FK ber-`effective_from` / `effective_to`):
  - `payroll_structure_id` (membungkus sekumpulan komponen gaji, bukan assign 15 rumus satu-satu)
  - `overtime_policy_id`
  - `leave_policy_id`
  - `attendance_policy_id` _(opsional)_
- Saat tambah karyawan baru, otomatis terisi _default policy_.
- Untuk perubahan massal, **wajib** sediakan **Bulk Assign** di halaman detail policy dengan filter (`Cabang`, `Divisi`, `Level`, `Status`).
- Pengecualian untuk 1–2 karyawan cukup memakai **override opsional** di profil karyawan tersebut (tidak perlu bikin skema baru untuk 1 orang).

### 5.2 Formula Engine & Lookup Tables

- `FormulaBuilder` tetap **100% domain-agnostic** (murni menghitung angka, **tanpa `eval`**).
- **Syntax `LOOKUP` berbasis `columnKey`** (bukan nomor urut kolom Excel yang rapuh saat kolom di-reorder):
  - `LOOKUP(lookupValue, "tableId", [columnKey], [rangeLookup])`
    - Jika `rangeLookup` tidak diisi, otomatis mengikuti `table.matchMode` (`"range"` atau `"exact"`).
    - `rangeLookup = true` → urutkan `key` angka ascending, ambil baris terbesar dengan `key <= lookupValue`.
    - `rangeLookup = false` → kecocokan persis `key == lookupValue`.
  - `BRACKET_PROGRESSIVE("tableId", value, [columnKey])` → kalkulasi kumulatif berlapis; batas atas tiap lapisan otomatis dari `key` baris berikutnya (baris terakhir sampai `>= +∞`).
- **Tampilan UI Label-First, Key-Second** di tampilan read-only, `Palette`, dan `Sample Inputs` (mudah dibaca HR non-teknis), dengan key monospace muted + `<ClipboardButton />` 1-klik copy. Mode edit tetap menampilkan validasi key yang ketat (`key` wajib & unik sebagai SSOT).
- `Rincian Rumus` (`Formula Breakdown`) murni `mono`, deduplikasi variabel, dan mengikuti format angka global (`useAppConfigStore.numberFormat`).

### 5.3 Pemisahan `variables` vs `master_*` vs `lookup_table_*`

| Konsep                   | Contoh                                                                                                            | Asal di DB                                                                                                                      | Sifat                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **`variables`**          | `base_salary`, `worked_days`, `overtime_hours`, `ptkp_amount`, `ter_category`                                     | Tabel entitas/transaksi asli (`employees`, `attendances`, `employee_leaves`, `master_ptkp`) untuk **1 karyawan**                | Daftar di-whitelist di kode BE per modul (tidak boleh query sembarang kolom DB).                                                              |
| **Master Data**          | `master_ptkp` (`id`, `code`, `label`, `annual_amount`, `ter_category`), `employee_status`, `master_grade`         | Tabel SQL permanen dengan FK ketat                                                                                              | Dipakai sebagai opsi dropdown profil karyawan; bisa diadaptasi read-only ke `lookupTables` bila perlu; edit di route masternya sendiri.       |
| **Custom Lookup Tables** | `lookup_table_pph21_ter`, `lookup_table_pph21_progresif`, `lookup_table_denda_telat`, `lookup_table_komisi_sales` | Record di **1 tabel generik** `formula_lookup_tables` (`code`, `label`, `key_label`, `value_columns`, `rows`, `effective_from`) | **Wajib prefix `lookup_table_`** agar bebas dikelola user tanpa risiko bentrok ID dengan master data; edit di route _Master Tabel Referensi_. |

- Di dalam `FormulaBuilder`, tab **Tabel Referensi** selalu **read-only** (dengan slot pintasan `lookupTablesAction` ke route pengelolaannya).
- Jangan membuat 2 tabel PTKP terpisah: cukup 1 `master_ptkp` (`id`, `code`, `label`, `annual_amount`, `ter_category`, `effective_from`).

### 5.4 Run Payroll & Snapshot

1. Ambil skema aktif karyawan per periode (`effective_from` / `effective_to`).
2. Siapkan `variables` dari DB + `lookupTables` yang berlaku pada tanggal cutoff.
3. Evaluasi batch berurutan secara _topological sort_ (`evaluateFormulaBatch` — deteksi circular dependency otomatis).
4. Tandai nominal hasil rumus dengan badge **`F`** & lock (override manual harus eksplisit + masuk audit log).
5. Tampilkan **delta vs periode sebelumnya** dan review anomali sebelum finalisasi.
6. Saat periode ditutup (_close period_), simpan **immutable snapshot** string rumus + baris tabel referensi yang digunakan (`createFormulaSnapshot`) supaya slip gaji lama tidak berubah saat regulasi/rumus baru diterbitkan.

### 5.5 Pola UX Navigasi Detail (ContextPanel vs Modal)

- **Default detail/list cepat (Desktop & Mobile):** gunakan `ContextPanel` global di `CommonAppShell2`:
  - Mendukung override dinamis per pemanggilan `open(content, { maxW, variant })` (`"push" | "overlay"`).
  - Mendukung navigasi stack: `open()`, `push()`, `back()`, `canGoBack` + otomatis menampilkan `BackButton` di header.
  - Sinkron dengan `window.history.pushState` / `popstate` (tombol **Back** browser/HP mundur 1 level di dalam panel) dan auto-close aman saat pindah route.
- **Modal:** khusus form create/edit yang besar atau konfirmasi destruktif.

### 5.6 Pola i18n & Kode

- Key generik wajib di `action.*` / `common.*` (mis. `action.fullscreen`, `action.exit_fullscreen`, `action.undo`, `action.redo`, `action.sign_out`, `action.select`, `action.close`, `action.search`, `action.clear`, `action.retry`, `action.reset`, `common.settings`, `common.system`, `common.more_count`) — jangan diduplikasi di namespace fitur.
- Prettier terinstall di `devDependencies` dan masuk ke `pnpm verify` (`format:check && lint && typecheck && test`).

### 5.7 Audit Trail, Approval Berjenjang Modular & Concurrency

1. **Base Columns Seragam di Semua Tabel (Hybrid Ramping):**
   - `created_by` / `created_at` (pembuat/pengunggah awal — immutable)
   - `updated_by` / `updated_at` (pengubah terakhir)
   - Khusus tabel ber-workflow: + `reviewed_by` / `reviewed_at` / `review_note` (ringkasan keputusan akhir)
   - Seluruh histori multi-aksi (upload, revisi, verify, reject, import, export, override payroll) masuk ke 1 tabel polimorfik **`audit_logs`** (`entity_type`, `entity_id`, `action`, `actor_id`, `note`, `before`, `after`, `created_at`).
2. **Modular Approval + `supervisor_id` (Mekari-Compatible):**
   - Setiap karyawan memiliki 1 kolom **`supervisor_id`** (`Atasan Langsung`).
   - **SSOT konfigurasi step:** `approval_workflows` + `approval_workflow_steps` di `/hr/master/approvals` (jumlah jenjang bebas `1..N`, `approver_type`: `direct_manager` | `department_head` | `user` | `position` | `role`, `mode`: `any` | `all`, `fallback_role_id`).
   - **Tidak ada silent fallback:** tenant baru di-_auto-seed_ workflow default di DB (`leave`/`overtime`/`shift_swap` → `direct_manager` fallback `hr_admin`; `employee_document`/`reimbursement`/`cash_advance` → `hr_admin`). Jika alur belum disetup/dinonaktifkan, submit ditolak secara eksplisit.
   - **SSOT runtime per transaksi:** saat submit, template di-_snapshot_ ke **`approval_steps`** agar perubahan master tidak merusak transaksi berjalan.
3. **Concurrency / Race Condition (Level DB):**
   - Semua approval, lock payroll, dan aksi rebutan (mis. banyak pengaju tukar shift ke slot yang sama) wajib memakai **DB transaction + row lock (`SELECT ... FOR UPDATE`) + partial unique index** (`409 Conflict` untuk aksi yang kalah).
4. **UX 1 Kolom `Status` + `Popover`:**
   - Tabel tetap **1 kolom `Status`** (`Menunggu (0/2)`, `Diproses (1/2)`, `Disetujui`, `Ditolak`), tidak pernah `status_1` / `status_2`.
   - Daftar step & approver ditampilkan lewat **`Popover`** ringkas saat badge/status diklik.
5. **Interoperabilitas & Feature Flags (`P0 / P1 / P2`):**
   - Data wajib terbuka lewat **`Pusat Impor & Ekspor`** (`/hr/data-transfer`) + tombol ekspor/impor kontekstual, seluruhnya tercatat di `audit_logs`.
   - **`NavItem.flag`** ditampilkan kecil absolut di kiri atas `NavNode` (terlihat di mode rail & expanded), mendukung `"themeColorPalette"` (di-resolve dari `useThemeStore`). `P0` tanpa badge; `P1` (`orange`) tetap dirender penuh dengan tombol aksi `disabled` + tooltip bila belum aktif; `P2` (`neutral`) tampil dummy.
   - **Update Dokumen Wajib ESS (Non-Destructive):** perubahan KTP/KK/NPWP/Rekening/dll disimpan sebagai versi pending berstatus **`Perlu Verifikasi`** sementara versi aktif yang sudah terverifikasi tetap dipakai payroll/pajak sampai ditinjau HR.

---

## 6. Kesiapan Repo `hrms-frontend` Saat Ini

- **Stack:** React 19, TypeScript, Vite, Chakra UI v3, Zustand v5, React Hook Form + Zod, TanStack Router & Query, Paraglide JS (`id`/`en`), Vitest, Prettier.
- **Komponen kunci yang sudah matang:**
  - `FormulaBuilder` + `FormulaLookupTableEditor` + engine (`tokenizer`, `parser`, `validator`, `evaluator`, `runner`, `hint`, 21/21 unit test lulus).
  - `ScheduleCalendar` (`Month` & `Agenda`, multi-day `endDate`, `startTime`/`endTime`, `description`, `weekStartsOn`, klik sel tanggal/badge/`+N lainnya` terintegrasi `ContextPanel`, `isLoading`).
  - `ContextPanel` (terpasang di `CommonAppShell2`, stack + history + dynamic `maxW`/`variant`).
  - `DataViewTable` (batch actions, sorting, pagination, row context menu), `HierarchyView`, `Timeline`, `StatGrid`, `PrintLayout`, `SignaturePad`, `CameraCapture`, `CodeScanner`, `RichTextEditor`, 10+ chart, `Map`, `Floorplan`.
- **Komponen yang baiknya dibuat sambil jalan di fase app (bukan blocker):**
  - _Filter Bar / Active Filter Chips_ di atas `DataViewTable`
  - _Shift Roster / Attendance Matrix_ (baris = karyawan, kolom = tanggal 1–31)
  - _Excel/CSV Import Wizard_ (upload → mapping kolom → preview error)
  - Verifikasi mode _date range_ pada `DatePicker`
- **Status verifikasi:** `prettier`, `eslint`, `tsc -p tsconfig.app.json --noEmit`, dan full suite Vitest **24/24 file lulus (298/298 test hijau)** — termasuk `chakra-system.contrast.test.ts` (APCA 88/88) dan `registry.smoke.test.tsx` (65/65).

---

## 7. Urutan Build MVP yang Disarankan

1. **Pondasi & Master Data:** module flags/nav registry, _Organization_ (Cabang, Divisi, Jabatan/Level), _Employee Status_, _PTKP_ (`code`, `label`, `annual_amount`, `ter_category`).
2. **Data Karyawan:** list (`DataViewTable` + Bulk Assign policy), form tambah/edit karyawan (FK ke master + default policy), detail profil dengan extension slot tabs.
3. **Skema & Rumus Dinamis:** _Master Tabel Referensi_ (`lookup_table_*`), _Komponen Gaji_ (`Fixed` / `Percentage` / `Formula`), _Struktur Gaji_, _Skema Lembur_, _Skema Cuti_.
4. **Operasional Harian:** _Shift & Attendance_ (`ScheduleCalendar` + Roster Matrix), _Cuti & Approval_, _Dokumen & Expiry Reminder_.
5. **Run Payroll:** batch eval berurutan, badge `F` + lock/override audit log, _delta_ vs bulan lalu, close period snapshot, dan cetak slip gaji (`PrintLayout`).

---

## 8. Poin untuk Dirancang Lanjut (Diskusi Produk / BE)

- **Multi-tenancy:** strategi isolasi tenant (schema/DB/row-level) dan bentuk response _module flags_.
- **Approval Workflow Engine:** _(terkunci — lihat bagian 5.7 di bawah)_
- **Kontrak API / Swagger:** skema final `employees`, `policies`, `payroll_components`, `payroll_structures`, `formula_lookup_tables`, `payroll_runs`, `payroll_snapshots`, `client_sites`, `approval_workflows`, `approval_steps`, dan `audit_logs`.
- **Kebijakan Override & Retroactive Payroll:** cara menangani koreksi absensi/promosi mundur (_rapel_) setelah payroll bulan sebelumnya di-close.
- **Compliance Tambahan:** aturan pembulatan BPJS/PPh 21, cetak bukti potong tahunan (1721-A1), dan export format bank.
