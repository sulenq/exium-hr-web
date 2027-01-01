// src/features/hr/components/schedules/roster-cell-edit.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import type { RosterCellEditModalProps } from "@/features/hr/types/schedules.type";
import { useId, useMemo, useState } from "react";

const OFF_VALUE = "__off__";

export const RosterCellEditModal = (props: RosterCellEditModalProps) => {
  // Props
  const {
    modalKey,
    children,
    target,
    shiftOptions,
    isSubmitting = false,
    onConfirm,
    onCloseComplete,
  } = props;

  // Hooks
  const formId = useId();
  const { isOpen, open, close } = usePopDisclosure({ modalKey });

  // States
  const targetKey = target
    ? `${target.employeeId}-${target.date}-${target.shiftId ?? OFF_VALUE}`
    : "";
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [prevTargetKey, setPrevTargetKey] = useState(targetKey);
  const [selectedShift, setSelectedShift] = useState<string>(
    target?.shiftId ?? OFF_VALUE,
  );

  if (targetKey !== prevTargetKey || (isOpen && !prevIsOpen)) {
    setPrevTargetKey(targetKey);
    setPrevIsOpen(isOpen);
    setSelectedShift(target?.shiftId ?? OFF_VALUE);
  } else if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
  }

  // Derived Values
  const selectOptions = useMemo(
    () => [
      {
        value: OFF_VALUE,
        label: "Libur / Off",
        description: "Tidak dijadwalkan bekerja pada tanggal ini",
      },
      ...shiftOptions.map((shift) => ({
        value: shift.id,
        label: shift.label,
        description: shift.hours,
      })),
    ],
    [shiftOptions],
  );

  // Handlers
  const handleClose = () => {
    close();
    onCloseComplete?.();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    await onConfirm({
      employeeId: target.employeeId,
      date: target.date,
      shiftId: selectedShift === OFF_VALUE ? null : selectedShift,
    });
    close();
    onCloseComplete?.();
  };

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={handleClose}
      size={"sm"}
    >
      {children && <Modal.Trigger asChild={true}>{children}</Modal.Trigger>}

      <Modal.Content>
        <Modal.Header>
          <Modal.Title>{"Atur Shift Karyawan"}</Modal.Title>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body>
          <VStack
            as={"form"}
            id={formId}
            onSubmit={handleSubmit}
            gap={4}
            w={"full"}
          >
            {target && (
              <VStack gap={1} w={"full"}>
                <P fontWeight={"medium"}>{target.employeeName}</P>

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {target.dateLabel}
                </P>
              </VStack>
            )}

            <Field label={"Pilih Shift"} w={"full"}>
              <FocusSelectInput
                modalKey={`${modalKey}.shift`}
                options={selectOptions}
                value={selectedShift}
                clearable={false}
                onValueChange={(val) => setSelectedShift(val ?? OFF_VALUE)}
                placeholder={"Pilih shift"}
              />
            </Field>
          </VStack>
        </Modal.Body>

        <Modal.Footer>
          <Modal.ActionContainer>
            <Button
              type={"submit"}
              form={formId}
              primary={true}
              loading={isSubmitting}
            >
              {"Simpan Shift"}
            </Button>

            <Button
              type={"button"}
              variant={"outline"}
              onClick={handleClose}
              disabled={isSubmitting}
            >
              {"Batal"}
            </Button>
          </Modal.ActionContainer>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
};
