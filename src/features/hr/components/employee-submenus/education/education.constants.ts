// src/features/hr/components/employee-submenus/education/education.constants.ts

import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";

export const EDUCATION_FORM_FIELDS: MasterFormFieldDef[] = [
  {
    name: "level",
    label: "Jenjang",
    type: "select",
    defaultValue: "S1",
    options: [
      { value: "SMA/SMK", label: "SMA / SMK" },
      { value: "D3", label: "D3" },
      { value: "S1", label: "S1 / D4" },
      { value: "S2", label: "S2" },
    ],
  },
  { name: "institution", label: "Institusi / Universitas", type: "text" },
  { name: "major", label: "Jurusan / Program Studi", type: "text" },
  {
    name: "periodLabel",
    label: "Periode",
    type: "text",
    placeholder: "2018 – 2022",
  },
  { name: "gpa", label: "IPK / Nilai", type: "text", optional: true },
  { name: "city", label: "Kota", type: "text", optional: true },
];
