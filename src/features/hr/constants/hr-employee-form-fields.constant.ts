// src/features/hr/constants/hr-employee-form-fields.constant.ts

import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const EMPLOYEE_FORM_FIELDS: MasterFormFieldDef[] = [
  { name: "nip", label: "NIP", type: "text", placeholder: "EXM-2026-0401" },
  { name: "name", label: "Nama Lengkap", type: "text" },
  { name: "role", label: "Jabatan", type: "text" },
  { name: "department", label: "Divisi / Unit", type: "text" },
  { name: "branch", label: "Cabang / Site", type: "text" },
  { name: "email", label: "Email", type: "text", optional: true },
  { name: "phone", label: "Telepon", type: "text", optional: true },
  {
    name: "lastEducationInstitution",
    label: "Tempat Pendidikan Terakhir",
    type: "text",
    optional: true,
    placeholder: "Universitas Dian Nuswantoro",
  },
  {
    name: "lastEducationMajor",
    label: "Jurusan Pendidikan Terakhir",
    type: "text",
    optional: true,
    placeholder: "Teknik Informatika",
  },
  {
    name: "status",
    label: "Status Karyawan",
    type: "select",
    defaultValue: "active",
    options: [
      { value: "active", label: "Aktif" },
      { value: "probation", label: "Masa Percobaan" },
      { value: "on_leave", label: "Cuti" },
      { value: "inactive", label: "Nonaktif" },
    ],
  },
];

