# Kontrak REST API — P0 (`exium-hr-web`)

Referensi langsung untuk tim Backend berdasarkan seluruh file `src/**/api/*.api.ts` yang sudah diimplementasikan di frontend.

## 1. Envelope & Error Standar

- **Single:** `{ success: true, message: string, data: T, timestamp: string }`
- **Paginated List:** `{ success: true, message: string, data: { items: T[], pagination: { totalItems, totalPages, currentPage, itemsPerPage, hasNextPage, hasPrevPage } }, timestamp: string }`
- **Error:** `{ success: false, message: string, code: string, errors?: Record<string, string[]>, timestamp: string }`
- **Status Code:** `400` bad request, `401` unauthenticated, `403` forbidden, `404` not found, **`409` conflict** (approval serentak, tukar shift rebutan, payroll run sudah terkunci), `422` validation error.
- **Query Params List Standar:** `page`, `pageSize`, `search`, `sortBy`, `sortDir` (`asc` | `desc`).
- **Base Audit Fields (semua entitas):** `createdBy`, `createdByName?`, `createdAt`, `updatedBy`, `updatedByName?`, `updatedAt`.
- **Approval Fields (entitas ber-workflow):** `status`, `reviewedBy`, `reviewedAt`, `reviewNote`, `approvalSummary` (`{ status, approvedCount, totalSteps, currentStepOrder, steps[] }`).

---

## 2. Shared Endpoints

| Method | Path                                                  | Sumber File                         |
| ------ | ----------------------------------------------------- | ----------------------------------- |
| `POST` | `/api/v1/shared/files/upload` (`multipart/form-data`) | `src/shared/api/file-upload.api.ts` |
| `GET`  | `/api/v1/shared/files/:fileId/download`               | `src/shared/api/file-upload.api.ts` |

---

## 3. HR Master Data (`/api/v1/hr/master/*`)

Semua resource berikut mendukung pola CRUD standar:
`GET <path>` (list paginated), `GET <path>/:id`, `POST <path>`, `PATCH <path>/:id`, `DELETE <path>/:id`.

| Resource             | Path                                    | Extra Endpoints                     | Type File                                            |
| -------------------- | --------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| Cabang & Lokasi      | `/api/v1/hr/master/branches`            | —                                   | `hr/types/master/master-branches.type.ts`            |
| Klien & Kontrak Site | `/api/v1/hr/master/client-sites`        | `GET\|PUT /:id/checkpoints`         | `hr/types/master/master-client-sites.type.ts`        |
| Divisi / Unit        | `/api/v1/hr/master/departments`         | —                                   | `hr/types/master/master-departments.type.ts`         |
| Jabatan & Grade      | `/api/v1/hr/master/positions`           | —                                   | `hr/types/master/master-positions.type.ts`           |
| Status Karyawan      | `/api/v1/hr/master/employment-statuses` | —                                   | `hr/types/master/master-employment-statuses.type.ts` |
| Jenjang Pendidikan   | `/api/v1/hr/master/educations`          | —                                   | `hr/types/master/master-educations.type.ts`          |
| Role & Hak Akses     | `/api/v1/hr/master/roles`               | `GET /api/v1/hr/master/permissions` | `hr/types/master/master-roles.type.ts`               |
| Alur Persetujuan     | `/api/v1/hr/master/approvals`           | Auto-seed default per tenant        | `hr/types/master/master-approvals.type.ts`           |
| Shift                | `/api/v1/hr/master/shifts`              | —                                   | `hr/types/master/master-shifts.type.ts`              |
| Jam Kerja Non-Shift  | `/api/v1/hr/master/non-shift-hours`     | —                                   | `hr/types/master/master-non-shift-hours.type.ts`     |
| Hari Libur           | `/api/v1/hr/master/holidays`            | Filter `year`, `type`               | `hr/types/master/master-holidays.type.ts`            |
| Tipe Cuti            | `/api/v1/hr/master/leave-types`         | —                                   | `hr/types/master/master-leave-types.type.ts`         |
| Kebijakan Lembur     | `/api/v1/hr/master/overtime-policies`   | `POST /:id/bulk-assign`             | `hr/types/master/master-overtime-policies.type.ts`   |
| PTKP (SSOT)          | `/api/v1/hr/master/ptkp`                | Filter `terCategory`                | `hr/types/master/master-ptkp.type.ts`                |
| Jadwal Penggajian    | `/api/v1/hr/master/payroll-schedules`   | —                                   | `hr/types/master/master-payroll-schedules.type.ts`   |
| Tabel Referensi      | `/api/v1/hr/master/lookup-tables`       | Prefix `code`: `lookup_table_`      | `hr/types/master/master-lookup-tables.type.ts`       |

---

## 4. HR Karyawan & Dokumen (`/api/v1/hr/employees/*`)

| Method       | Path                                                   | Catatan                              |
| ------------ | ------------------------------------------------------ | ------------------------------------ |
| `GET\|POST`  | `/api/v1/hr/employees`                                 | List + create karyawan               |
| `GET\|PATCH` | `/api/v1/hr/employees/:id`                             | Detail & update profil               |
| `GET`        | `/api/v1/hr/employees/:id/sections/:section`           | Lazy section `ContextPanel`          |
| `POST`       | `/api/v1/hr/employees/bulk-assign-policy`              | Assign massal struktur/lembur/jadwal |
| `GET`        | `/api/v1/hr/employees/changes`                         | Riwayat perubahan                    |
| `GET\|POST`  | `/api/v1/hr/employees/transfers`                       | List & buat mutasi                   |
| `POST`       | `/api/v1/hr/employees/transfers/:id/{approve\|reject}` | Transaksi DB + `409` guard           |
| `GET\|POST`  | `/api/v1/hr/employees/documents`                       | List & catat dokumen                 |
| `GET`        | `/api/v1/hr/employees/documents/:id/versions`          | Riwayat versi dokumen                |
| `POST`       | `/api/v1/hr/employees/documents/:id/{verify\|reject}`  | Non-destructive versioning           |

### `GET /api/v1/hr/employees`

Query params:

- `page?: number` (default `1`)
- `pageSize?: number` (default `20`)
- `search?: string` (cocokkan `name`, `nip`, `role`, `department`, `branch`)
- `sortBy?: "name" | "role" | "department" | "branch" | "status"` (whitelist di BE)
- `sortDir?: "asc" | "desc"`
- `status?: "active" | "on_leave" | "probation" | "inactive"`
- `statusId?: string` (filter master `employmentStatusId`)
- `departmentId?: string`
- `positionId?: string`
- `branchId?: string`
- `clientSiteId?: string`

Response (`200`):

```json
{
  "success": true,
  "message": "string",
  "data": {
    "items": [
      {
        "id": "string",
        "nip": "string",
        "nik": "string | null",
        "name": "string",
        "avatarUrl": "string | null",
        "role": "string",
        "department": "string",
        "branch": "string",
        "clientSiteId": "string | null",
        "branchId": "string | null",
        "departmentId": "string | null",
        "positionId": "string | null",
        "employmentStatusId": "string | null",
        "lastEducationId": "string | null",
        "lastEducationInstitution": "string | null",
        "lastEducationMajor": "string | null",
        "supervisorId": "string | null",
        "ptkpId": "string | null",
        "payrollStructureId": "string | null",
        "overtimePolicyId": "string | null",
        "payrollScheduleId": "string | null",
        "email": "string | null",
        "phone": "string | null",
        "joinDate": "string | null",
        "contractEndDate": "string | null",
        "status": "active | on_leave | probation | inactive",
        "statusLabel": "string",
        "colorPalette": "string",
        "createdBy": "string",
        "createdByName": "string",
        "createdAt": "string",
        "updatedBy": "string",
        "updatedByName": "string",
        "updatedAt": "string"
      }
    ],
    "pagination": {
      "totalItems": 0,
      "totalPages": 1,
      "currentPage": 1,
      "itemsPerPage": 20,
      "hasNextPage": false,
      "hasPrevPage": false
    }
  },
  "timestamp": "string"
}
```

### `POST /api/v1/hr/employees`

Request body:

```json
{
  "nip": "string (required)",
  "nik": "string | null (optional, 16 digit)",
  "name": "string (required)",
  "avatarUrl": "string | null (optional)",
  "role": "string (required)",
  "department": "string (required)",
  "branch": "string (required)",
  "email": "string | null (optional)",
  "phone": "string | null (optional)",
  "branchId": "string | null (optional)",
  "clientSiteId": "string | null (optional)",
  "departmentId": "string | null (optional)",
  "positionId": "string | null (optional)",
  "employmentStatusId": "string | null (optional)",
  "lastEducationId": "string | null (optional)",
  "lastEducationInstitution": "string | null (optional)",
  "lastEducationMajor": "string | null (optional)",
  "supervisorId": "string | null (optional)",
  "ptkpId": "string | null (optional)",
  "joinDate": "string | null (optional, ISO date)",
  "contractEndDate": "string | null (optional, ISO date)",
  "status": "active | on_leave | probation | inactive (default: active)"
}
```

Response (`201`): envelope single dengan objek karyawan lengkap (sama seperti elemen `items[]` di atas).

### `GET /api/v1/hr/employees/:id`

Response (`200`): envelope single dengan objek karyawan lengkap (sama seperti elemen `items[]` di atas).

### `PATCH /api/v1/hr/employees/:id`

Request body: seluruh field dari `POST /api/v1/hr/employees` bersifat opsional (partial update), termasuk `nip`, `nik`, `name`, `avatarUrl`, `role`, `department`, `branch`, `email`, `phone`, `joinDate`, `contractEndDate`, dan `status`.

Response (`200`): envelope single dengan objek karyawan terbaru (sama seperti elemen `items[]` di atas).

### `GET /api/v1/hr/employees/:id/sections/:section`

Path param `section`: `"profile" | "employment" | "attendance" | "leave" | "overtime" | "payroll" | "documents" | "reimbursements" | "loans" | "performance" | "career" | "licenses" | "family" | "education" | "assets" | "activity"`.

Response (`200`):

```json
{
  "success": true,
  "message": "string",
  "data": {
    "employeeId": "string",
    "section": "string",
    "summary": [
      {
        "label": "string",
        "value": "string",
        "colorPalette": "string (optional)"
      }
    ],
    "items": [
      {
        "id": "string",
        "title": "string",
        "subtitle": "string (optional)",
        "badgeLabel": "string (optional)",
        "badgeColorPalette": "string (optional)",
        "fields": [
          {
            "label": "string",
            "value": "string",
            "mono": false,
            "copyable": false,
            "masked": false
          }
        ]
      }
    ],
    "profile": {
      "personal": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "identity": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "contact": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "address": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "bank": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "educationAndPhysical": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ],
      "metadata": [
        {
          "label": "string",
          "value": "string",
          "mono": false,
          "copyable": false,
          "masked": false
        }
      ]
    },
    "updatedAt": "string"
  },
  "timestamp": "string"
}
```

Catatan: field `profile` hanya dikembalikan ketika `section === "profile"` (opsional pada section lain).

---

## 5. HR Waktu, Kehadiran, Roster & Patroli

| Method      | Path                                                      | Catatan                                    |
| ----------- | --------------------------------------------------------- | ------------------------------------------ |
| `GET`       | `/api/v1/hr/attendance/summary`                           | StatCard harian                            |
| `GET`       | `/api/v1/hr/attendance`                                   | Rekap presensi harian                      |
| `GET`       | `/api/v1/hr/attendance/logs`                              | Raw logs (`ess_gps`, `device`, `manual`)   |
| `POST`      | `/api/v1/hr/attendance/manual`                            | Input manual oleh HR + `reason` wajib      |
| `GET\|POST` | `/api/v1/hr/attendance/corrections`                       | Koreksi / anulir                           |
| `POST`      | `/api/v1/hr/attendance/corrections/:id/{approve\|reject}` | Transaksi DB + `409` guard                 |
| `GET`       | `/api/v1/hr/attendance/patrol`                            | Monitoring patroli sekuensial              |
| `GET\|POST` | `/api/v1/hr/schedules`                                    | Pola jadwal                                |
| `GET`       | `/api/v1/hr/schedules/roster`                             | Roster bulanan                             |
| `PUT`       | `/api/v1/hr/schedules/roster/cells`                       | Bulk upsert sel shift                      |
| `POST`      | `/api/v1/hr/schedules/roster/copy-previous`               | Duplikasi bulan sebelumnya                 |
| `GET\|POST` | `/api/v1/hr/schedules/swaps`                              | Pengajuan tukar shift                      |
| `POST`      | `/api/v1/hr/schedules/swaps/:id/{approve\|reject}`        | **Wajib `SELECT ... FOR UPDATE` + `409`!** |
| `GET`       | `/api/v1/hr/leave/summary`                                | StatCard cuti                              |
| `GET\|POST` | `/api/v1/hr/leave/requests`                               | Pengajuan cuti                             |
| `POST`      | `/api/v1/hr/leave/requests/:id/{approve\|reject}`         | Potong kuota dalam 1 transaksi             |
| `GET`       | `/api/v1/hr/leave/quotas`                                 | Saldo kuota cuti                           |
| `POST`      | `/api/v1/hr/leave/quotas/generate`                        | Generate kuota tahunan                     |
| `GET\|POST` | `/api/v1/hr/overtime`                                     | Rekap & input SPL manual HR                |
| `POST`      | `/api/v1/hr/overtime/:id/{approve\|reject}`               | Transaksi DB + `409` guard                 |

---

## 6. HR Payroll, Operasional, Laporan & Audit

| Method      | Path                                                        | Catatan                                             |
| ----------- | ----------------------------------------------------------- | --------------------------------------------------- |
| `GET`       | `/api/v1/hr/payroll/variables`                              | Whitelist variabel `FormulaBuilder`                 |
| `GET\|POST` | `/api/v1/hr/payroll/components`                             | Komponen gaji                                       |
| `GET\|POST` | `/api/v1/hr/payroll/structures`                             | Struktur gaji                                       |
| `GET\|POST` | `/api/v1/hr/payroll/deductions`                             | Pinjaman & potongan                                 |
| `GET`       | `/api/v1/hr/payroll/summary`                                | StatCard periode                                    |
| `GET`       | `/api/v1/hr/payroll`                                        | Overview periode                                    |
| `GET\|POST` | `/api/v1/hr/payroll/runs`                                   | Batch payroll                                       |
| `PATCH`     | `/api/v1/hr/payroll/runs/:runId/items/:employeeId/override` | Override manual + `reason` + `audit_logs`           |
| `POST`      | `/api/v1/hr/payroll/runs/:runId/finalize`                   | Lock + immutable snapshot (`409` jika sudah locked) |
| `GET`       | `/api/v1/hr/payroll/history`                                | Arsip payroll final                                 |
| `POST`      | `/api/v1/hr/payroll/history/:runId/publish-payslips`        | Rilis slip ke ESS                                   |
| `GET\|POST` | `/api/v1/hr/announcements`                                  | Broadcast pengumuman                                |
| `POST`      | `/api/v1/hr/announcements/:id/publish`                      | Terbitkan pengumuman                                |
| `GET`       | `/api/v1/hr/data-transfer/entities`                         | Entitas impor/ekspor P0                             |
| `GET`       | `/api/v1/hr/data-transfer/jobs`                             | Riwayat impor/ekspor                                |
| `POST`      | `/api/v1/hr/data-transfer/imports/preview`                  | Validasi file sebelum commit                        |
| `POST`      | `/api/v1/hr/data-transfer/exports`                          | Generate ekspor CSV/XLSX                            |
| `GET`       | `/api/v1/hr/reports/attendance`                             | Rekap laporan kehadiran                             |
| `GET`       | `/api/v1/hr/audit-logs`                                     | Jejak audit polimorfik                              |
| `GET`       | `/api/v1/hr/dashboard/summary`                              | KPI ringkasan dashboard HR                          |

---

## 7. ESS Portal (`/api/v1/ess/*`)

| Method | Path                                           | Catatan                                |
| ------ | ---------------------------------------------- | -------------------------------------- |
| `GET`  | `/api/v1/ess/home`                             | Ringkasan beranda ESS                  |
| `GET`  | `/api/v1/ess/attendance/today`                 | Status shift hari ini                  |
| `GET`  | `/api/v1/ess/attendance/history`               | Riwayat presensi                       |
| `POST` | `/api/v1/ess/attendance/{clock-in\|clock-out}` | GPS geofence validation                |
| `GET`  | `/api/v1/ess/schedules`                        | Jadwal shift mingguan (read-only)      |
| `GET`  | `/api/v1/ess/patrol/today`                     | Rute pos patroli hari ini              |
| `POST` | `/api/v1/ess/patrol/check-ins`                 | Idempoten via `clientEventId`          |
| `POST` | `/api/v1/ess/patrol/check-ins/sync`            | Batch sync antrean offline             |
| `GET`  | `/api/v1/ess/documents/mandatory`              | 9 slot wajib + status verifikasi       |
| `POST` | `/api/v1/ess/documents/mandatory/:slotId`      | Buat versi `pending_verification`      |
| `GET`  | `/api/v1/ess/documents/personal`               | Storage pribadi (5MB/file, kuota 50MB) |
| `GET`  | `/api/v1/ess/payslips`                         | Daftar slip gaji karyawan              |
| `GET`  | `/api/v1/ess/announcements`                    | Pengumuman karyawan                    |
| `GET`  | `/api/v1/ess/profile`                          | Profil kepegawaian (read-only)         |
| `*`    | `/api/inbox/*`                                 | Reuse `notification.inbox.api.ts`      |

---

## 8. Autentikasi (`/api/auth/login`)

`POST /api/auth/login` menerima `identifier` fleksibel (**Email** atau **NIP**) agar karyawan tanpa email kerja tetap dapat masuk.

- **Normalisasi FE & BE:** `trim()`; jika `identifier.includes("@")` gunakan lowercase dan query `WHERE email = $1` (unique index), selain itu gunakan uppercase dan query `WHERE nip = $1` (unique index).
- **Request Body:**
  ```json
  {
    "identifier": "string (email lowercase atau NIP uppercase)",
    "password": "string (min 6)"
  }
  ```
- **Response (`200` — salah satu bentuk `data`):**
  ```json
  {
    "success": true,
    "message": "string",
    "data": {
      "tokenType": "Bearer",
      "accessToken": "string",
      "expiresIn": 3600,
      "user": {
        "id": "string",
        "email": "string",
        "name": "string",
        "role": "internal | mitra",
        "createdAt": "string",
        "updatedAt": "string"
      }
    },
    "timestamp": "string"
  }
  ```
  Atau untuk alur MFA internal:
  ```json
  {
    "mfaRequired": true,
    "mfaToken": "string",
    "mfaTokenExpiresIn": 300
  }
  ```
  ```json
  {
    "requiresTotpSetup": true,
    "mfaToken": "string",
    "mfaTokenExpiresIn": 300
  }
  ```
