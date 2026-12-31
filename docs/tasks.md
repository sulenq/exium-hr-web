# Roadmap Task FE (P0 Only) — `exium-hr-web`

Dokumen eksekusi **Frontend-first (P0 Mandatory)** agar tim **Backend** bisa langsung mengikuti kontrak endpoint, payload, dan response dari setiap file `*.api.ts`.

> **Ruang lingkup:** Hanya modul **P0** (tanpa `P1_FLAG` / `P2_FLAG` di `hr.navs.ts` dan `ess.navs.ts`). Modul **P1** & **P2** sengaja ditunda ke fase berikutnya.
> **Referensi:** [blueprint.md](./blueprint.md) · [menu-spec.md](./menu-spec.md)

---

## Checkpoint Batch (Progress Tracker)

- [x] **Batch 0 — Fondasi Data Layer & Kontrak Bersama** (`audit`, `approval`, `queryKeys`, helper pagination/response, reusable components)
- [x] **Batch 1 — Lapis 1A: Master Organisasi, Kepegawaian & Akses** (8 modul: Cabang, Klien/Site, Divisi, Jabatan, Status, Pendidikan, Role, Alur Persetujuan)
- [x] **Batch 2 — Lapis 1B: Master Kebijakan Waktu, Pajak & Referensi** (8 modul: Shift, Non-Shift, Libur, Tipe Cuti, Lembur, PTKP, Jadwal Payroll, Tabel Referensi)
- [x] **Batch 3 — Lapis 2A: Karyawan, Mutasi & Dokumen** (`Direktori`, `Detail ContextPanel`, `Perubahan & Transfer`, `Dokumen & Kontrak` + verifikasi versi)
- [x] **Batch 4 — Lapis 2B: Waktu, Kehadiran, Roster & Patroli** (`Presensi`, `Log`, `Koreksi`, `Patroli`, `Jadwal`, `Roster Matrix 1–31`, `Tukar Shift`, `Cuti & Kuota`, `Lembur`)
- [x] **Batch 5 — Lapis 3A: Payroll Engine, Potongan & Slip** (`Komponen Gaji`, `Struktur Gaji`, `Pinjaman & Potongan`, `Run Payroll`, `Proses Payroll`, `Riwayat & Slip`)
- [x] **Batch 6 — Lapis 3B: Operasional, Laporan, Impor/Ekspor & Dashboard** (`Pengumuman`, `Pusat Impor & Ekspor`, `Laporan Kehadiran`, `Audit Log`, `Dashboard`)
- [x] **Batch 7 — ESS P0 (Portal Karyawan Mobile-First)** (`Beranda`, `Presensi`, `Jadwal`, `Patroli`, `Dokumen 2 Tab`, `Slip Gaji`, `Pengumuman`, `Notifikasi`, `Profil`)
- [x] **Batch 8 — Audit Kontrak BE, Hardening & Verifikasi Akhir** (Zero TS/ESLint/Prettier error, dummy fallback audit, ringkasan OpenAPI/endpoint map untuk BE)

---

## Standar Arsitektur FE → BE (Wajib di Semua Task)

### 1. Pemisahan File per Sub-modul

Mengikuti pola [notification.inbox.api.ts](../src/features/notification/api/notification.inbox.api.ts) dan [notification.inbox.service.ts](../src/features/notification/services/notification.inbox.service.ts):

```text
src/features/<domain>/
├── types/<module>.type.ts            # Entity, QueryParams, CreatePayload, UpdatePayload, Response (use `type`, no inline type)
├── api/<module>.api.ts               # Pure HTTP calls via apiClient + ApiResponse<T> / PaginatedResponse<T> + dummy fallback if isDummyDataEnabled()
├── services/<module>.service.ts      # Wrapper tipis + mapping/normalisasi domain + error guard
├── hooks/use-<module>.query.ts       # TanStack Query hooks (query + mutation + invalidation)
├── components/<module>.*.tsx         # Form modal/drawer (RHF+Zod), ContextPanel detail, filter bar
└── pages/<domain>.<module>.page.tsx  # Wiring DataViewTable + PageTitle + ContextPanel/usePopDisclosure
```

### 2. Kontrak Envelope & Query Standar (Pegangan BE)

- **Single response:** `ApiResponse<T>` → `{ success, message, data: T, timestamp }` (`src/shared/types/common-response.type.ts`).
- **List response:** `ApiResponse<PaginatedResponse<T>>` → `{ items: T[], pagination: { totalItems, totalPages, currentPage, itemsPerPage, hasNextPage, hasPrevPage } }`.
- **Error response:** `ApiErrorResponse` → `{ success: false, message, code, errors?: Record<string, string[]>, timestamp }`.
- **Query params standar:** `page`, `pageSize`, `search`, `sortBy`, `sortDir` (`asc` | `desc`), plus filter spesifik modul.
- **Konflik concurrency (`409 Conflict`):** approval serentak, tukar shift rebutan, dan lock payroll harus mengembalikan `code: "CONFLICT"` yang ditampilkan jelas ke user (no silent fallback).
- **Prefix endpoint REST:** `/api/v1/hr/...` (HR Admin), `/api/v1/ess/...` (Employee Self-Service), `/api/v1/shared/...` (audit/approval/upload generik).

### 3. Base Columns Audit & Approval (Wajib di Payload Type)

- **Semua entitas:** `id`, `createdBy`, `createdAt`, `updatedBy`, `updatedAt`.
- **Entitas ber-workflow (approval/verifikasi):** + `status`, `reviewedBy`, `reviewedAt`, `reviewNote`, `approvalSummary` (`{ approvedCount, totalSteps, currentStepOrder, steps: ApprovalStep[] }`).
- **Tabel UX:** 1 kolom `Status` saja (badge), klik membuka `Popover` daftar jenjang & approver (`approvalSummary.steps`).

### 4. Konvensi UI Wajib

- `DataViewTable`: 1 `useMemo` implicit return `{ columns, data, batchActions, itemActions }`.
- `isLoading`: `<Skeleton />` full width. `isFetching`: tabel tetap tampil + `<Loader size={"md"} />` overlay `bg={"bg.canvas/50"}`.
- Create button di header: `<Button primary={true} variant={"ghost"}>`. CTA footer form/modal: `<Button primary={true}>`.
- Modal/Dialog/Drawer: `usePopDisclosure({ modalKey })` unik per item; nested pakai prefix titik (`${parentKey}.child`).
- Side panel detail: `useContextPanelDisclosure({ panelKey })` (`?panel=...` dot-notation; `open` replace di root, `push` saat nested).
- Tidak ada border pada container halaman; `colorPalette={"neutral"}` (bukan `"gray"`).

### 5. Checklist Definition of Done (Per Task / Per Batch)

- [ ] `*.type.ts`, `*.api.ts`, `*.service.ts`, dan `hooks/*.query.ts` lengkap & terdaftar di `query.keys.ts`.
- [ ] Dummy data fallback hanya aktif jika `isDummyDataEnabled()` `true` (memakai `src/shared/constants/dummy-data/hr/...` atau `ess/...`).
- [ ] Form CRUD memakai React Hook Form + Zod dengan validasi inline & error server (`errors` field map).
- [ ] `pnpm exec prettier --check`, `eslint`, dan `tsc -p tsconfig.app.json --noEmit` nol error di seluruh file berubah.

---

## Batch 0 — Fondasi Data Layer & Kontrak Bersama

- [x] **0.1 Audit & perluasan `src/shared/types/common-response.type.ts`**
  - Tambah base types: `AuditFields` (`createdBy`, `createdAt`, `updatedBy`, `updatedAt`, plus optional `createdByName`, `updatedByName`), `ReviewFields` (`reviewedBy`, `reviewedAt`, `reviewNote`), `SortParams` (`sortBy`, `sortDir`), `EffectivePeriod` (`effectiveFrom`, `effectiveTo`).
- [x] **0.2 Shared Approval & Audit types/components**
  - Files: `src/shared/types/approval.type.ts`, `src/shared/types/audit-log.type.ts`, `src/features/shared/components/approval-status.popover.tsx`.
  - Konten: Badge 1 kolom `Status` (`Menunggu (0/2)`, `Diproses (1/2)`, `Disetujui`, `Ditolak`) + `Popover` timeline jenjang approver (`direct_manager`, `department_head`, `user`, `position`, `role`).
- [x] **0.3 Shared Filter Bar & Export/Import helper**
  - Files: `src/features/shared/components/table-filter-bar.tsx`, `src/features/shared/types/table-filter-bar.type.ts`, `src/shared/utils/file/download.utils.ts`.
  - Konten: `SearchInput` + slot filter dropdown + reset filter chips di atas `DataViewTable`; helper unduh Blob CSV/XLSX/PDF dengan nama file dari `Content-Disposition`.
- [x] **0.4 Shared File Upload contract**
  - Files: `src/shared/api/file-upload.api.ts`, `src/shared/services/file-upload.service.ts`, `src/shared/types/file-upload.type.ts`.
  - Endpoint BE: `POST /api/v1/shared/files/upload` (`multipart/form-data`, validasi mime & max size), `GET /api/v1/shared/files/:fileId/download`.
- [x] **0.5 Query Keys namespace `hr` & `ess`**
  - File: `src/shared/libs/tanstack-query/query.keys.ts`.
  - Tambah struktur `queryKeys.hr.*` (master, employees, attendance, patrol, schedules, leave, overtime, payroll, announcements, dataTransfer, reports, auditLogs, dashboard) dan `queryKeys.ess.*` (home, attendance, schedules, patrol, documents, payslips, announcements, notifications, profile).
- [x] **0.6 Shared `EmployeeSelect` & Master Option selectors**
  - Files: `src/features/shared/components/hr-employee.select.tsx`, `src/features/shared/components/approval-action.modal.tsx` (modal Approve/Reject dengan catatan wajib saat Reject).

---

## Batch 1 — Lapis 1A: Master Organisasi, Kepegawaian & Akses

> Semua master mengikuti kontrak standar: `GET` list (paginated + search + filter `isActive`), `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` (atau soft toggle active). Folder `src/features/hr/api/master/`, `services/master/`, `types/master/`, `hooks/master/`.

- [x] **1.1 Cabang & Lokasi (`/hr/master/branches`)**
  - Files: `master-branches.{type,api,service}.ts`, `use-master-branches.query.ts`, `hr.master-branches.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/branches`, `GET|PATCH|DELETE /api/v1/hr/master/branches/:id`.
  - Field penting: `code`, `name`, `city`, `address`, `latitude`, `longitude`, `geofenceRadiusMeters`, `timezone`, `isActive`.
  - Action: `Tambah Cabang`, `Edit`, `Aktif/Nonaktifkan`, `Hapus`.
- [x] **1.2 Klien & Kontrak Site (`/hr/master/client-sites`)** _(P0 outsourcing)_
  - Files: `master-client-sites.{type,api,service}.ts`, `use-master-client-sites.query.ts`, `hr.master-client-sites.page.tsx`, modal form + `ContextPanel` detail kontrak/checkpoint site.
  - Endpoints: `GET|POST /api/v1/hr/master/client-sites`, `GET|PATCH|DELETE /api/v1/hr/master/client-sites/:id`, `GET|PUT /api/v1/hr/master/client-sites/:id/checkpoints`.
  - Field penting: `clientName`, `siteCode`, `siteName`, `branchId`, `city`, `umkAmount`, `contractStart`, `contractEnd`, `requiredHeadcount`, `cutoffDay`, `latitude`, `longitude`, `geofenceRadiusMeters`, `checkpoints[]` (`order`, `name`, `qrCodeToken`, `notes`), `status`.
  - Action: `Tambah Site`, `Edit`, `Kelola Pos Checkpoint`, `Detail` (`ContextPanel`), `Arsipkan`.
- [x] **1.3 Divisi / Unit (`/hr/master/departments`)**
  - Files: `master-departments.{type,api,service}.ts`, `use-master-departments.query.ts`, `hr.master-departments.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/departments`, `GET|PATCH|DELETE /api/v1/hr/master/departments/:id`.
  - Field penting: `code`, `name`, `parentDepartmentId?`, `headEmployeeId?`, `employeeCount`, `isActive`.
- [x] **1.4 Jabatan & Grade (`/hr/master/positions`)**
  - Files: `master-positions.{type,api,service}.ts`, `use-master-positions.query.ts`, `hr.master-positions.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/positions`, `GET|PATCH|DELETE /api/v1/hr/master/positions/:id`.
  - Field penting: `code`, `name`, `level`, `grade`, `departmentId?`, `defaultPayrollStructureId?`, `isActive`.
- [x] **1.5 Status Karyawan (`/hr/master/employment-statuses`)**
  - Files: `master-employment-statuses.{type,api,service}.ts`, `use-master-employment-statuses.query.ts`, `hr.master-employment-statuses.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/employment-statuses`, `GET|PATCH|DELETE /api/v1/hr/master/employment-statuses/:id`.
  - Field penting: `code`, `name` (`PKWT`, `PKWTT`, `Harian`, `Magang`, dll.), `isContractBased`, `requiresEndDate`, `employeeCount`, `isActive`.
- [x] **1.6 Jenjang Pendidikan (`/hr/master/educations`)** _(P0)_
  - Files: `master-educations.{type,api,service}.ts`, `use-master-educations.query.ts`, `hr.master-educations.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/educations`, `GET|PATCH|DELETE /api/v1/hr/master/educations/:id`.
  - Field penting: `code`, `name` (`SD`, `SMP`, `SMA/SMK`, `D3`, `S1`, `S2`, `S3`), `rankOrder`, `description`, `isActive`.
- [x] **1.7 Role & Hak Akses (`/hr/master/roles`)**
  - Files: `master-roles.{type,api,service}.ts`, `use-master-roles.query.ts`, `hr.master-roles.page.tsx`, modal/panel permission matrix.
  - Endpoints: `GET /api/v1/hr/master/permissions`, `GET|POST /api/v1/hr/master/roles`, `GET|PATCH|DELETE /api/v1/hr/master/roles/:id`.
  - Field penting: `code`, `name`, `description`, `permissionKeys[]`, `userCount`, `isSystemRole` (system role tidak bisa dihapus).
- [x] **1.8 Alur Persetujuan (`/hr/master/approvals`)**
  - Files: `master-approvals.{type,api,service}.ts`, `use-master-approvals.query.ts`, `hr.master-approvals.page.tsx`, builder step modal/panel.
  - Endpoints: `GET|POST /api/v1/hr/master/approvals`, `GET|PATCH|DELETE /api/v1/hr/master/approvals/:id`.
  - Field penting: `moduleKey` (`leave` | `overtime` | `shift_swap` | `attendance_correction` | `employee_document` | `employee_transfer`), `name`, `isActive`, `steps[]` (`order`, `approverType`: `direct_manager` | `department_head` | `user` | `position` | `role`, `targetId?`, `mode`: `any` | `all`, `fallbackRoleId`).
  - Catatan BE: auto-seed default workflow per tenant; tolak submit transaksi jika workflow belum disetup/nonaktif.

---

## Batch 2 — Lapis 1B: Master Kebijakan Waktu, Pajak & Referensi

- [x] **2.1 Shift (`/hr/master/shifts`)**
  - Files: `master-shifts.{type,api,service}.ts`, `use-master-shifts.query.ts`, `hr.master-shifts.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/shifts`, `GET|PATCH|DELETE /api/v1/hr/master/shifts/:id`.
  - Field penting: `code`, `name`, `startTime`, `endTime`, `crossDay` (shift malam), `breakMinutes`, `lateToleranceMinutes`, `earlyLeaveToleranceMinutes`, `colorPalette`, `isActive`.
- [x] **2.2 Jam Kerja Non-Shift (`/hr/master/non-shift-hours`)**
  - Files: `master-non-shift-hours.{type,api,service}.ts`, `use-master-non-shift-hours.query.ts`, `hr.master-non-shift-hours.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/non-shift-hours`, `GET|PATCH|DELETE /api/v1/hr/master/non-shift-hours/:id`.
  - Field penting: `name`, `branchId?`, `days[]` (`dayOfWeek`, `isWorkday`, `startTime`, `endTime`, `breakStart`, `breakEnd`), `lateToleranceMinutes`, `isActive`.
- [x] **2.3 Hari Libur (`/hr/master/holidays`)**
  - Files: `master-holidays.{type,api,service}.ts`, `use-master-holidays.query.ts`, `hr.master-holidays.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/holidays`, `GET|PATCH|DELETE /api/v1/hr/master/holidays/:id` (filter `year`, `type`).
  - Field penting: `name`, `date`, `type` (`national` | `joint_leave` | `company`), `deductsAnnualLeave`, `notes`.
- [x] **2.4 Tipe Cuti (`/hr/master/leave-types`)**
  - Files: `master-leave-types.{type,api,service}.ts`, `use-master-leave-types.query.ts`, `hr.master-leave-types.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/leave-types`, `GET|PATCH|DELETE /api/v1/hr/master/leave-types/:id`.
  - Field penting: `code`, `name`, `defaultQuotaDays`, `isPaid`, `deductsAnnualQuota`, `requiresAttachment`, `maxCarryForwardDays`, `minNoticeDays`, `isActive`.
- [x] **2.5 Kebijakan Lembur (`/hr/master/overtime-policies`)**
  - Files: `master-overtime-policies.{type,api,service}.ts`, `use-master-overtime-policies.query.ts`, `hr.master-overtime-policies.page.tsx`, modal form + bulk assign ke karyawan.
  - Endpoints: `GET|POST /api/v1/hr/master/overtime-policies`, `GET|PATCH|DELETE /api/v1/hr/master/overtime-policies/:id`, `POST /api/v1/hr/master/overtime-policies/:id/bulk-assign`.
  - Field penting: `code`, `name`, `calculationMethod` (`multiplier` | `flat_rate` | `formula`), `tiers[]` (`dayType`: `workday` | `weekend` | `holiday`, `fromHour`, `toHour`, `multiplier`), `formula?`, `roundingMinutes`, `maxDailyHours`, `effectiveFrom`, `effectiveTo?`.
- [x] **2.6 PTKP (`/hr/master/ptkp`)**
  - Files: `master-ptkp.{type,api,service}.ts`, `use-master-ptkp.query.ts`, `hr.master-ptkp.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/ptkp`, `GET|PATCH|DELETE /api/v1/hr/master/ptkp/:id`.
  - Field penting: `code` (`TK/0`, `K/0`, ..., `K/3`), `label`, `annualAmount`, `terCategory` (`A` | `B` | `C`), `effectiveFrom`, `effectiveTo?`. (1 tabel SSOT sesuai blueprint §5.3).
- [x] **2.7 Jadwal Penggajian (`/hr/master/payroll-schedules`)**
  - Files: `master-payroll-schedules.{type,api,service}.ts`, `use-master-payroll-schedules.query.ts`, `hr.master-payroll-schedules.page.tsx`, modal form.
  - Endpoints: `GET|POST /api/v1/hr/master/payroll-schedules`, `GET|PATCH|DELETE /api/v1/hr/master/payroll-schedules/:id`.
  - Field penting: `code`, `name`, `cutoffStartDay`, `cutoffEndDay`, `payDay`, `prorateMethod` (`calendar_days` | `working_days` | `fixed_30`), `isDefault`, `isActive`.
- [x] **2.8 Tabel Referensi (`/hr/master/lookup-tables`)**
  - Files: `master-lookup-tables.{type,api,service}.ts`, `use-master-lookup-tables.query.ts`, `hr.master-lookup-tables.page.tsx`, integrasi `FormulaLookupTableEditor`.
  - Endpoints: `GET|POST /api/v1/hr/master/lookup-tables`, `GET|PATCH|DELETE /api/v1/hr/master/lookup-tables/:id`.
  - Field penting: `code` (wajib prefix `lookup_table_`), `label`, `description`, `matchMode` (`range` | `exact`), `keyColumn`, `valueColumns[]`, `rows[]`, `effectiveFrom`, `effectiveTo?`.

---

## Batch 3 — Lapis 2A: Karyawan, Mutasi & Dokumen

- [x] **3.1 Direktori Karyawan (`/hr/employees`)**
  - Files: `employees.{type,api,service}.ts`, `use-employees.query.ts`, `hr.employees.page.tsx`, form modal Tambah/Edit karyawan + Bulk Assign policy.
  - Endpoints:
    - `GET /api/v1/hr/employees` (filter: `branchId`, `clientSiteId`, `departmentId`, `positionId`, `statusId`, `search`)
    - `GET /api/v1/hr/employees/:id` (detail lengkap + active policies)
    - `POST /api/v1/hr/employees`
    - `PATCH /api/v1/hr/employees/:id`
    - `POST /api/v1/hr/employees/bulk-assign-policy` (`employeeIds[]`, `payrollStructureId?`, `overtimePolicyId?`, `leaveTypeIds?`, `effectiveFrom`)
  - Field penting: `nip`, `name`, `nik`, `kkNumber`, `npwp`, `bpjsTk`, `bpjsKes`, `gender`, `birthPlace`, `birthDate`, `religion`, `maritalStatus`, `lastEducationId` (FK `master_educations`), `lastEducationInstitution`, `lastEducationMajor`, `phone`, `email`, `domicileAddress`, `bankName`, `bankAccountNumber`, `bankAccountHolder`, `branchId`, `clientSiteId?`, `departmentId`, `positionId`, `employmentStatusId`, `supervisorId?` (Mekari-compatible), `ptkpId`, `joinDate`, `contractEndDate?`, `payrollStructureId`, `overtimePolicyId`, `payrollScheduleId`, `status`.
- [x] **3.2 Detail Karyawan `ContextPanel` (`?panel=employee.<id>.<section>`)**
  - Files: `hr.employee-detail.context-panel.tsx`, `hr.employee-detail.profile.context-panel.tsx`, sub-panel P0 (`employment`, `attendance`, `leave`, `overtime`, `payroll`, `documents`, `loans`, `career`, `family`, `education`, `activity`).
  - Endpoints: `GET /api/v1/hr/employees/:id/sections/:section` (lazy query hanya saat sub-menu dibuka; menjaga `scrollTop` di panel root!).
  - Action: Tombol `Edit` di header/card membuka modal edit yang ter-wire ke `PATCH /api/v1/hr/employees/:id`.
- [x] **3.3 Perubahan & Mutasi (`/hr/employees/changes` & `/hr/employees/transfers`)**
  - Files: `employee-changes.{type,api,service}.ts`, `use-employee-changes.query.ts`, `hr.employees-changes.page.tsx`, `hr.employees-transfers.page.tsx`, modal `Buat Mutasi`.
  - Endpoints:
    - `GET /api/v1/hr/employees/changes` (filter `type`, `status`, `effectiveFrom`, `effectiveTo`)
    - `GET|POST /api/v1/hr/employees/transfers`
    - `POST /api/v1/hr/employees/transfers/:id/approve` & `/reject` (`note`, `409` jika sudah diproses)
  - Field penting: `employeeId`, `changeType` (`promotion` | `rotation` | `mutation` | `status_change` | `salary_change`), `fromBranchId/DepartmentId/PositionId/ClientSiteId`, `toBranchId/DepartmentId/PositionId/ClientSiteId`, `effectiveFrom`, `skNumber`, `attachmentFileId`, `approvalSummary`.
- [x] **3.4 Dokumen & Kontrak (`/hr/employees/documents`)**
  - Files: `employee-documents.{type,api,service}.ts`, `use-employee-documents.query.ts`, `hr.employees-documents.page.tsx`, modal `Unggah Dokumen`, modal `Verifikasi / Tolak` + riwayat versi.
  - Endpoints:
    - `GET /api/v1/hr/employees/documents` (filter: `category`, `isMandatory`, `verificationStatus`, `expiringWithinDays`, `employeeId`)
    - `POST /api/v1/hr/employees/documents`
    - `GET /api/v1/hr/employees/documents/:id/versions`
    - `POST /api/v1/hr/employees/documents/:id/verify` (`note?`)
    - `POST /api/v1/hr/employees/documents/:id/reject` (`note` wajib)
    - `GET /api/v1/hr/employees/documents/:id/download`
  - Konten khusus: mendukung **non-destructive versioning** dari ESS (`pendingVersion` status `Perlu Verifikasi` sementara versi `Terverifikasi` tetap aktif untuk payroll/pajak).

---

## Batch 4 — Lapis 2B: Waktu, Kehadiran, Roster & Patroli

- [x] **4.1 Presensi & Log Presensi (`/hr/attendance` & `/hr/attendance/logs`)**
  - Files: `attendance.{type,api,service}.ts`, `use-attendance.query.ts`, `hr.attendance.page.tsx`, `hr.attendance-logs.page.tsx`, `ContextPanel` detail foto/GPS clock-in/out.
  - Endpoints:
    - `GET /api/v1/hr/attendance/summary` (`date`, `branchId`, `clientSiteId`, `departmentId`)
    - `GET /api/v1/hr/attendance` (daily recap per karyawan)
    - `GET /api/v1/hr/attendance/logs` (raw logs: `employeeId`, `startDate`, `endDate`, `source`: `ess_gps` | `device` | `manual`)
    - `POST /api/v1/hr/attendance/manual` (input manual oleh HR + wajib `reason`)
- [x] **4.2 Koreksi / Anulir Presensi (`/hr/attendance/corrections`)**
  - Files: `attendance-corrections.{type,api,service}.ts`, `use-attendance-corrections.query.ts`, `hr.attendance-corrections.page.tsx`, modal buat koreksi/anulir + approve/reject.
  - Endpoints: `GET|POST /api/v1/hr/attendance/corrections`, `POST /api/v1/hr/attendance/corrections/:id/approve`, `POST /api/v1/hr/attendance/corrections/:id/reject`.
  - Field penting: `employeeId`, `attendanceDate`, `type` (`clock_in_fix` | `clock_out_fix` | `full_day_fix` | `annul`), `originalClockIn/Out`, `requestedClockIn/Out`, `reason`, `attachmentFileId?`, `approvalSummary`.
- [x] **4.3 Patroli & Checkpoint (`/hr/attendance/patrol`)** _(P0 klien pertama)_
  - Files: `patrol.{type,api,service}.ts`, `use-patrol.query.ts`, `hr.attendance-patrol.page.tsx`, `ContextPanel` detail urutan scan checkpoint + foto + koordinat GPS.
  - Endpoints:
    - `GET /api/v1/hr/attendance/patrol` (filter: `date`, `clientSiteId`, `employeeId`, `status`: `completed` | `in_progress` | `missed`)
    - `GET /api/v1/hr/attendance/patrol/:sessionId` (urutan checkpoint + waktu scan + GPS + foto + status sinkron offline)
    - `GET /api/v1/hr/attendance/patrol/export` (CSV/Excel)
- [x] **4.4 Jadwal & Shift (`/hr/schedules`) + Roster Matrix 1–31 (`/hr/schedules/roster`)**
  - Files: `schedules.{type,api,service}.ts`, `use-schedules.query.ts`, `hr.schedules.page.tsx`, `hr.schedules-roster.page.tsx`, komponen reusable `ShiftRosterMatrix` (sticky kolom nama karyawan, kolom tanggal 1–31, highlight pos kosong vs `requiredHeadcount`, quick-assign shift per sel).
  - Endpoints:
    - `GET|POST /api/v1/hr/schedules`, `GET|PATCH|DELETE /api/v1/hr/schedules/:id`
    - `GET /api/v1/hr/schedules/roster` (`month`: `YYYY-MM`, `clientSiteId?`, `branchId?`, `departmentId?`)
    - `PUT /api/v1/hr/schedules/roster/cells` (bulk upsert cell: `entries: [{ employeeId, date, shiftId | null }]`)
    - `POST /api/v1/hr/schedules/roster/copy-previous` (`sourceMonth`, `targetMonth`, `clientSiteId?`)
- [x] **4.5 Tukar Shift (`/hr/schedules/swaps`)**
  - Files: `shift-swaps.{type,api,service}.ts`, `use-shift-swaps.query.ts`, `hr.schedules-swaps.page.tsx`, modal `Input Tukar Shift` (oleh HR karena ESS P1).
  - Endpoints: `GET|POST /api/v1/hr/schedules/swaps`, `POST /api/v1/hr/schedules/swaps/:id/approve`, `POST /api/v1/hr/schedules/swaps/:id/reject`.
  - Concurrency note: wajib tangani `409 Conflict` saat slot target sudah dipakai pengajuan lain yang lebih dulu disetujui.
- [x] **4.6 Cuti & Izin (`/hr/leave`, `/hr/leave/requests`, `/hr/leave/quotas`)**
  - Files: `leave.{type,api,service}.ts`, `use-leave.query.ts`, `hr.leave.page.tsx`, `hr.leave-requests.page.tsx`, `hr.leave-quotas.page.tsx`, modal `Input Pengajuan Cuti` (manual oleh HR) & modal `Atur / Generate Kuota`.
  - Endpoints:
    - `GET /api/v1/hr/leave/summary`
    - `GET|POST /api/v1/hr/leave/requests`
    - `POST /api/v1/hr/leave/requests/:id/approve` & `/reject`
    - `GET /api/v1/hr/leave/quotas` & `PUT /api/v1/hr/leave/quotas/:employeeId/:leaveTypeId`
    - `POST /api/v1/hr/leave/quotas/generate` (`year`, `leaveTypeId`, `branchId?`)
- [x] **4.7 Lembur (`/hr/overtime`)**
  - Files: `overtime.{type,api,service}.ts`, `use-overtime.query.ts`, `hr.overtime.page.tsx`, modal `Input Lembur / SPL` (manual oleh HR karena ESS P1) + approve/reject.
  - Endpoints: `GET|POST /api/v1/hr/overtime`, `POST /api/v1/hr/overtime/:id/approve`, `POST /api/v1/hr/overtime/:id/reject`.
  - Field penting: `employeeId`, `date`, `startTime`, `endTime`, `durationMinutes`, `policyId`, `estimatedAmount` (preview dari BE), `reason`, `approvalSummary`.

---

## Batch 5 — Lapis 3A: Payroll Engine, Potongan & Slip

- [x] **5.1 Komponen Gaji (`/hr/payroll/components`)**
  - Files: `payroll-components.{type,api,service}.ts`, `use-payroll-components.query.ts`, `hr.payroll-components.page.tsx`, modal/drawer form dengan integrasi `FormulaBuilder` (saat `calculationType === "formula"`).
  - Endpoints:
    - `GET /api/v1/hr/payroll/variables` (whitelist variabel payroll untuk `Palette` `FormulaBuilder`, sesuai blueprint §5.3)
    - `GET|POST /api/v1/hr/payroll/components`, `GET|PATCH|DELETE /api/v1/hr/payroll/components/:id`
  - Field penting: `code`, `name`, `type` (`earning` | `deduction` | `benefit`), `calculationType` (`fixed` | `percentage` | `formula`), `defaultAmount?`, `percentageOf?`, `formula?`, `isTaxable`, `isBpjsBase`, `isProrated`, `sortOrder`, `isActive`.
- [x] **5.2 Struktur Gaji (`/hr/payroll/structures`)**
  - Files: `payroll-structures.{type,api,service}.ts`, `use-payroll-structures.query.ts`, `hr.payroll-structures.page.tsx`, modal form + bulk assign ke karyawan.
  - Endpoints: `GET|POST /api/v1/hr/payroll/structures`, `GET|PATCH|DELETE /api/v1/hr/payroll/structures/:id`, `POST /api/v1/hr/payroll/structures/:id/bulk-assign`.
  - Field penting: `code`, `name`, `description`, `items[]` (`componentId`, `overrideAmount?`, `overrideFormula?`, `isOptional`), `assignedEmployeeCount`, `effectiveFrom`, `effectiveTo?`.
- [x] **5.3 Pinjaman & Potongan (`/hr/payroll/deductions`)**
  - Files: `payroll-deductions.{type,api,service}.ts`, `use-payroll-deductions.query.ts`, `hr.payroll-deductions.page.tsx`, modal form + `ContextPanel` jadwal cicilan.
  - Endpoints: `GET|POST /api/v1/hr/payroll/deductions`, `GET|PATCH|DELETE /api/v1/hr/payroll/deductions/:id`, `GET /api/v1/hr/payroll/deductions/:id/installments`.
  - Field penting: `employeeId`, `type` (`loan` | `cash_advance` | `penalty` | `other`), `totalAmount`, `tenorMonths`, `monthlyAmount`, `remainingBalance`, `startPeriod`, `status`.
- [x] **5.4 Proses Payroll & Run Payroll (`/hr/payroll` & `/hr/payroll/runs`)**
  - Files: `payroll-runs.{type,api,service}.ts`, `use-payroll-runs.query.ts`, `hr.payroll.page.tsx`, `hr.payroll-runs.page.tsx`, workspace detail run (`ContextPanel` / view dalam halaman dengan badge **`F`**, override modal + wajib alasan, panel **Delta vs Periode Lalu**, tombol **Finalize & Lock**).
  - Endpoints:
    - `GET /api/v1/hr/payroll/summary` (`period`)
    - `GET|POST /api/v1/hr/payroll/runs` (create draft run: `payrollScheduleId`, `period`, `cutoffStart`, `cutoffEnd`, `payDate`, `branchId?`, `clientSiteId?`)
    - `GET /api/v1/hr/payroll/runs/:runId` (detail header + items + anomalies + delta vs previous run)
    - `POST /api/v1/hr/payroll/runs/:runId/recalculate`
    - `PATCH /api/v1/hr/payroll/runs/:runId/items/:employeeId/override` (`componentCode`, `amount`, `reason` wajib — masuk `audit_logs`)
    - `POST /api/v1/hr/payroll/runs/:runId/finalize` (lock & simpan immutable `formulaSnapshot` — `409` jika sudah locked)
- [x] **5.5 Riwayat & Slip (`/hr/payroll/history`)**
  - Files: `payroll-history.{type,api,service}.ts`, `use-payroll-history.query.ts`, `hr.payroll-history.page.tsx`, preview slip (`PrintLayout`).
  - Endpoints:
    - `GET /api/v1/hr/payroll/history` (filter `year`, `payrollScheduleId`, `status`)
    - `GET /api/v1/hr/payroll/history/:runId/export` (CSV/XLSX/bank file)
    - `POST /api/v1/hr/payroll/history/:runId/publish-payslips` (rilis ke ESS)
    - `GET /api/v1/hr/payroll/payslips/:payslipId` & `/download`

---

## Batch 6 — Lapis 3B: Operasional, Laporan, Impor/Ekspor & Dashboard

- [x] **6.1 Pengumuman & Broadcast (`/hr/announcements`)**
  - Files: `announcements.{type,api,service}.ts`, `use-announcements.query.ts`, `hr.announcements.page.tsx`, modal form dengan `RichTextEditor` + selector target (`all` | `branch` | `client_site` | `department`).
  - Endpoints: `GET|POST /api/v1/hr/announcements`, `GET|PATCH|DELETE /api/v1/hr/announcements/:id`, `POST /api/v1/hr/announcements/:id/publish`.
- [x] **6.2 Pusat Impor & Ekspor (`/hr/data-transfer`)** _(P0 interoperabilitas)_
  - Files: `data-transfer.{type,api,service}.ts`, `use-data-transfer.query.ts`, `hr.data-transfer.page.tsx`, wizard impor (1. pilih entitas + unduh template → 2. upload CSV/XLSX → 3. preview & validasi baris error → 4. konfirmasi commit).
  - Endpoints:
    - `GET /api/v1/hr/data-transfer/entities` (daftar entitas P0 yang didukung + kolom)
    - `GET /api/v1/hr/data-transfer/jobs` (riwayat impor/ekspor)
    - `GET /api/v1/hr/data-transfer/templates/:entity` (download template XLSX/CSV)
    - `POST /api/v1/hr/data-transfer/imports/preview` (`multipart/form-data` → return validCount, errorRows[])
    - `POST /api/v1/hr/data-transfer/imports/:previewId/commit`
    - `POST /api/v1/hr/data-transfer/exports` (`entity`, `format`: `csv` | `xlsx`, `filters`) → return file/job
- [x] **6.3 Hub Laporan (`/hr/reports`) & Laporan Kehadiran (`/hr/reports/attendance`)**
  - Files: `reports.{type,api,service}.ts`, `use-reports.query.ts`, `hr.reports.page.tsx`, `hr.reports-attendance.page.tsx`.
  - Endpoints: `GET /api/v1/hr/reports/attendance` (`period`, `branchId?`, `clientSiteId?`, `departmentId?`), `GET /api/v1/hr/reports/attendance/export` (`format`: `csv` | `xlsx` | `pdf`).
- [x] **6.4 Audit Log (`/hr/audit-logs`)**
  - Files: `audit-logs.{type,api,service}.ts`, `use-audit-logs.query.ts`, `hr.audit-logs.page.tsx`, `ContextPanel` diff JSON `before` vs `after`.
  - Endpoints: `GET /api/v1/hr/audit-logs` (filter: `entityType`, `entityId`, `action`, `actorId`, `startDate`, `endDate`, `level`).
- [x] **6.5 Dashboard HR (`/hr/dashboard`)**
  - Files: `hr-dashboard.{type,api,service}.ts`, `use-hr-dashboard.query.ts`, `hr.dashboard.page.tsx`.
  - Endpoints: `GET /api/v1/hr/dashboard/summary` (`date?`) → headcount aktif, hadir/telat/alpha hari ini, pending approval count per modul, kontrak/dokumen segera expired, status patroli hari ini, status payroll periode aktif.

---

## Batch 7 — ESS P0 (Portal Karyawan Mobile-First)

> Folder `src/features/ess/{types,api,services,hooks,components,pages}/`.

- [x] **7.1 Beranda ESS (`/ess/home`)**
  - Files: `ess-home.{type,api,service}.ts`, `use-ess-home.query.ts`, `ess.home.page.tsx`, wire `EssAttendanceCard` & `EssAnnouncementsCard`.
  - Endpoint: `GET /api/v1/ess/home` (shift hari ini, status presensi, ringkasan KPI bulan ini, status patroli hari ini, 5 pengumuman terbaru).
- [x] **7.2 Presensi ESS (`/ess/attendance`)**
  - Files: `ess-attendance.{type,api,service}.ts`, `use-ess-attendance.query.ts`, `ess.attendance.page.tsx`.
  - Endpoints:
    - `GET /api/v1/ess/attendance/today`
    - `GET /api/v1/ess/attendance/history` (`month`, `page`, `pageSize`)
    - `POST /api/v1/ess/attendance/clock-in` (`latitude`, `longitude`, `accuracyMeters`, `photoFileId?`, `notes?`)
    - `POST /api/v1/ess/attendance/clock-out` (`latitude`, `longitude`, `accuracyMeters`, `photoFileId?`, `notes?`)
- [x] **7.3 Jadwal Saya (`/ess/schedules`)**
  - Files: `ess-schedules.{type,api,service}.ts`, `use-ess-schedules.query.ts`, `ess.schedules.page.tsx`.
  - Endpoint: `GET /api/v1/ess/schedules` (`startDate`, `endDate`, read-only).
- [x] **7.4 Patroli / Checkpoint (`/ess/home/patrol`)** _(P0 klien pertama + offline queue)_
  - Files: `ess-patrol.{type,api,service}.ts`, `use-ess-patrol.query.ts`, `hooks/use-patrol-offline-queue.ts` (IndexedDB/localStorage queue + auto-sync saat online), `ess.patrol.page.tsx`, modal `Check-in Pos` (integrasi `CodeScanner` QR + `CameraCapture` + geolocation).
  - Endpoints:
    - `GET /api/v1/ess/patrol/today` (rute sekuensial + status tiap pos)
    - `POST /api/v1/ess/patrol/check-ins` (`clientEventId` untuk idempotency offline sync!, `checkpointId`, `qrCodeToken`, `scannedAt`, `latitude`, `longitude`, `photoFileId?`, `notes?`)
    - `POST /api/v1/ess/patrol/check-ins/sync` (batch offline sync, return per-item status `synced` | `duplicate` | `rejected`)
- [x] **7.5 Dokumen ESS (`/ess/home/documents`)** _(2 Tab, non-destructive versioning)_
  - Files: `ess-documents.{type,api,service}.ts`, `use-ess-documents.query.ts`, `ess.documents.page.tsx`, modal `Unggah / Perbarui Dokumen` + `ContextPanel` riwayat verifikasi.
  - Endpoints:
    - `GET /api/v1/ess/documents/mandatory` (9 slot wajib: KTP, KK, NPWP, BPJS Kes, BPJS TK, Rekening, Ijazah, SKCK/Surat Sehat, Kontrak — dengan `activeVersion`, `pendingVersion`, `verificationStatus`, `updatedByName`, `reviewedByName`, `reviewNote`)
    - `POST /api/v1/ess/documents/mandatory/:slotCode` (`fileId`, `documentNumber?`, `expiresAt?`) → membuat versi `Perlu Verifikasi` tanpa menimpa versi aktif terverifikasi
    - `GET /api/v1/ess/documents/mandatory/:slotCode/history`
    - `GET|POST /api/v1/ess/documents/personal` (storage pribadi maks `5 MB/file`, kuota `50 MB`, return `usedBytes` & `quotaBytes`)
    - `DELETE /api/v1/ess/documents/personal/:id`
    - `GET /api/v1/ess/documents/:id/download`
- [x] **7.6 Slip Gaji (`/ess/home/payslips`)**
  - Files: `ess-payslips.{type,api,service}.ts`, `use-ess-payslips.query.ts`, `ess.payslips.page.tsx`, preview slip (`PrintLayout`).
  - Endpoints: `GET /api/v1/ess/payslips` (`year`), `GET /api/v1/ess/payslips/:id`, `GET /api/v1/ess/payslips/:id/download`.
- [x] **7.7 Pengumuman ESS (`/ess/home/announcements` & `/$announcementId`)**
  - Files: `ess-announcements.{type,api,service}.ts`, `use-ess-announcements.query.ts`, `ess.announcements.page.tsx`, `ess.announcement-detail.page.tsx` (render aman rich HTML/content).
  - Endpoints: `GET /api/v1/ess/announcements`, `GET /api/v1/ess/announcements/:id`.
- [x] **7.8 Notifikasi ESS (`/ess/notifications`)**
  - Wire penuh ke [notification.inbox.service.ts](../src/features/notification/services/notification.inbox.service.ts) yang sudah tersedia (`list`, `markAsRead`, `markAllAsRead`, `delete`, `clearAll`).
- [x] **7.9 Profil Saya ESS (`/ess/profile`)**
  - Files: `ess-profile.{type,api,service}.ts`, `use-ess-profile.query.ts`, `ess.profile.page.tsx`.
  - Endpoint: `GET /api/v1/ess/profile` (read-only biodata + info penempatan/atasan/status verifikasi dokumen).

---

## Batch 8 — Audit Kontrak BE, Hardening & Verifikasi Akhir

- [x] **8.1 Audit seluruh `*.api.ts` P0**
  - Pastikan semua endpoint konsisten prefix `/api/v1/{hr,ess,shared}/...`, memakai `ApiResponse<T>` / `PaginatedResponse<T>`, dan selalu mendukung `AbortSignal`.
  - Pastikan tidak ada silent fallback ketika `isDummyDataEnabled()` `false`.
- [x] **8.2 Buat ringkasan kontrak endpoint (`docs/api-contract-p0.md`)**
  - Ekstrak daftar tabel endpoint, method, query params, request body, response body, dan error code `400/401/403/404/409/422` dari file `*.api.ts` untuk diserahkan langsung ke tim BE.
- [x] **8.3 Unit tests & smoke checks**
  - Minimal test untuk: formatter/helper `data-transfer`, offline patrol queue idempotency, payroll formula/override guard, `useContextPanelDisclosure`, dan validasi form Zod kritis.
- [x] **8.4 Verifikasi build penuh**
  - `pnpm run format:check`
  - `pnpm run lint`
  - `pnpm run typecheck`
  - `pnpm run test`
  - `pnpm run build`
