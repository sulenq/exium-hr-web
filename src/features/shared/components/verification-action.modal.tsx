// src/features/shared/components/verification-action.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Field } from "@/design-system/components/input/field/field";
import { SegmentGroupInput } from "@/design-system/components/input/segment-group/segment-group-input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import type {
  VerificationActionFormValues,
  VerificationActionModalProps,
  VerificationDecision,
} from "@/features/shared/types/verification-action-modal.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { SealCheckIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

const verificationSchema = z
  .object({
    decision: z.enum(["approve", "reject"]),
    note: z.string().trim().max(500, "Catatan maksimal 500 karakter."),
  })
  .refine((data) => data.decision !== "reject" || data.note.length >= 3, {
    message: "Alasan penolakan wajib diisi minimal 3 karakter.",
    path: ["note"],
  });

export const VerificationActionModal = (
  props: VerificationActionModalProps,
) => {
  // Props
  const {
    modalKey,
    children,
    triggerLabel = "Verifikasi",
    hideTrigger = false,
    title,
    description,
    approveLabel = "Verifikasi",
    rejectLabel = "Tolak",
    defaultDecision = "approve",
    isSubmitting = false,
    onConfirm,
  } = props;

  // Hooks
  const formId = useId();
  const { isOpen, open, close } = usePopDisclosure({ modalKey });
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VerificationActionFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      decision: defaultDecision,
      note: "",
    },
  });

  // Derived Values
  const decision = useWatch({ control, name: "decision" });
  const isReject = decision === "reject";

  const decisionOptions = [
    { value: "approve", label: approveLabel },
    { value: "reject", label: rejectLabel },
  ];

  // Handlers
  const handleClose = () => {
    reset({ decision: defaultDecision, note: "" });
    close();
  };

  const onSubmit = handleSubmit(async (values) => {
    await onConfirm(values.decision, values.note);
    reset({ decision: defaultDecision, note: "" });
    close();
  });

  const triggerNode =
    children ??
    (!hideTrigger ? (
      <Button variant={"subtle"} colorPalette={"green"}>
        <AppIcon icon={SealCheckIcon} />
        {triggerLabel}
      </Button>
    ) : null);

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={handleClose}
      size={"sm"}
    >
      {triggerNode && (
        <Modal.Trigger asChild={true}>{triggerNode}</Modal.Trigger>
      )}

      <Modal.Content>
        <Modal.Header>
          <Modal.Title>{title}</Modal.Title>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body>
          <VStack
            as={"form"}
            id={formId}
            onSubmit={onSubmit}
            gap={4}
            w={"full"}
          >
            {description && (
              <P fontSize={"sm"} color={"fg.muted"}>
                {description}
              </P>
            )}

            <Field label={"Keputusan"} w={"full"}>
              <Controller
                name={"decision"}
                control={control}
                render={({ field }) => (
                  <SegmentGroupInput
                    w={"full"}
                    flexItem={true}
                    variant={"theme"}
                    colorPalette={isReject ? "red" : "green"}
                    options={decisionOptions}
                    value={field.value}
                    onValueChange={(details) => {
                      if (details.value) {
                        field.onChange(details.value as VerificationDecision);
                      }
                    }}
                  />
                )}
              />
            </Field>

            <Field
              label={isReject ? "Alasan Penolakan" : "Catatan / Alasan"}
              optional={!isReject}
              invalid={Boolean(errors.note)}
              errorText={errors.note?.message}
              w={"full"}
            >
              <Textarea
                {...register("note")}
                placeholder={
                  isReject
                    ? "Tuliskan alasan penolakan dengan jelas..."
                    : "Tambahkan catatan bila diperlukan..."
                }
                w={"full"}
              />
            </Field>
          </VStack>
        </Modal.Body>

        <Modal.Footer>
          <Modal.ActionContainer>
            <Button
              type={"submit"}
              form={formId}
              primary={!isReject}
              colorPalette={isReject ? "red" : undefined}
              loading={isSubmitting}
            >
              {isReject ? rejectLabel : approveLabel}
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
