// src/features/hr/components/attendance/create-attendance-correction.trigger.tsx

import { toast } from "@/design-system/components/toast";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useCreateAttendanceCorrectionMutation } from "@/features/hr/hooks/use-attendance.query";
import type { CreateAttendanceCorrectionTriggerProps } from "@/features/hr/types/attendance-correction-trigger.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { useMemo } from "react";

const EMPLOYEE_OPTIONS = DUMMY_EMPLOYEE_ITEMS.map((emp) => ({
  value: emp.id,
  label: `${emp.name} (${emp.nip})`,
}));

const BASE_FIELDS: MasterFormFieldDef[] = [
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "type",
    label: "Jenis Koreksi",
    type: "text",
    placeholder: "Lupa clock-out",
  },
  { name: "detail", label: "Keterangan / Usulan", type: "textarea" },
];

/**
 * Self-contained trigger + modal for creating an attendance correction/annulment.
 * Consumer only passes the trigger element as `children`.
 */
export const CreateAttendanceCorrectionTrigger = (
  props: CreateAttendanceCorrectionTriggerProps,
) => {
  // Props
  const {
    modalKey,
    children,
    defaultEmployeeId,
    defaultEmployeeName,
    lockEmployee = false,
    onSuccess,
  } = props;

  // Hooks
  const createMutation = useCreateAttendanceCorrectionMutation();

  // Derived Values
  const isLocked = lockEmployee && Boolean(defaultEmployeeId);

  const fields = useMemo<MasterFormFieldDef[]>(() => {
    if (isLocked) return BASE_FIELDS;
    return [
      {
        name: "employeeId",
        label: "Karyawan",
        type: "select",
        options: EMPLOYEE_OPTIONS,
        defaultValue: defaultEmployeeId,
      },
      ...BASE_FIELDS,
    ];
  }, [isLocked, defaultEmployeeId]);

  const initialValues = useMemo(
    () =>
      !isLocked && defaultEmployeeId
        ? { employeeId: defaultEmployeeId }
        : undefined,
    [isLocked, defaultEmployeeId],
  );

  // Handlers
  const handleSubmit = async (
    values: Record<string, string | number | boolean>,
  ) => {
    const resolvedEmployeeId = isLocked
      ? String(defaultEmployeeId)
      : String(values.employeeId);
    const resolvedEmployeeName =
      (isLocked && defaultEmployeeName) ||
      DUMMY_EMPLOYEE_ITEMS.find((emp) => emp.id === resolvedEmployeeId)?.name;

    await createMutation.mutateAsync({
      employeeId: resolvedEmployeeId,
      employeeName: resolvedEmployeeName,
      date: String(values.date),
      type: String(values.type),
      detail: String(values.detail),
    });
    toast.success("Koreksi presensi berhasil diajukan.");
    onSuccess?.();
  };

  return (
    <MasterFormModal
      modalKey={modalKey}
      title={"Buat Koreksi / Anulir Presensi"}
      fields={fields}
      initialValues={initialValues}
      isSubmitting={createMutation.isPending}
      onSubmitValues={handleSubmit}
    >
      {children}
    </MasterFormModal>
  );
};
