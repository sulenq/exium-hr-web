// src/features/hr/types/employee-edit.type.ts

import type { EmployeeRecord } from "@/features/hr/types/employees.type";
import type { ReactNode } from "react";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

export type EmployeeEditFormValues = {
  avatarUrl: string;
  nip: string;
  name: string;
  email: string;
  phone: string;
  employmentStatus: string;
  role: string;
  department: string;
  branch: string;
  joinDate: string;
  contractEndDate: string;
  supervisorName: string;
  ptkpCode: string;
  npwp: string;
  payrollSchedule: string;
  bankName: string;
  bankAccountNumber: string;
  bankAccountHolder: string;
  bpjsKesehatan: string;
  bpjsKetenagakerjaan: string;
  domicileAddress: string;
  city: string;
  postalCode: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
  lastEducationLevel: string;
  lastEducationInstitution: string;
  lastEducationMajor: string;
  graduationYear: string;
  notes: string;
};

export type EmployeeEditModalProps = {
  modalKey: string;
  employee: EmployeeRecord;
  children?: ReactNode;
  isSubmitting?: boolean;
  onSubmitEdit?: (values: EmployeeEditFormValues) => void | Promise<void>;
};

export type EmployeeEditSectionProps = {
  title: string;
  children: ReactNode;
};

export type EmployeeEditRowProps = {
  label: string;
  errorText?: string;
  stacked?: boolean;
  children: ReactNode;
};

export type EmployeeEditStepFormProps = {
  modalKey: string;
  control: Control<EmployeeEditFormValues>;
  register: UseFormRegister<EmployeeEditFormValues>;
  errors: FieldErrors<EmployeeEditFormValues>;
  selectedStatus?: string;
};

export type EmployeeEditFooterSurface = "glass" | "rimlessGlass" | "solid";

export type EmployeeEditFooterProps = {
  isSmallViewport: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
};
