// src/features/hr/types/employee-create.type.ts

import type { ReactNode } from "react";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

export type EmployeeCreateFormValues = {
  avatarUrl: string;
  nip: string;
  name: string;
  nik: string;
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

export type EmployeeCreateModalProps = {
  modalKey: string;
  children?: ReactNode;
  isSubmitting?: boolean;
  onSubmitCreate: (values: EmployeeCreateFormValues) => Promise<void> | void;
};

export type EmployeeCreateSectionProps = {
  title: string;
  children: ReactNode;
};

export type EmployeeCreateRowProps = {
  label: string;
  errorText?: string;
  stacked?: boolean;
  children: ReactNode;
};

export type EmployeeCreateStepFormProps = {
  modalKey: string;
  control: Control<EmployeeCreateFormValues>;
  register: UseFormRegister<EmployeeCreateFormValues>;
  errors: FieldErrors<EmployeeCreateFormValues>;
  selectedStatus?: string;
};

export type EmployeeCreateFooterSurface = "glass" | "rimlessGlass" | "solid";

export type EmployeeCreateFooterProps = {
  isSmallViewport: boolean;
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onBack: () => void;
  onNext: () => void;
  onQuickSave: () => void;
  onSubmit: () => void;
};
