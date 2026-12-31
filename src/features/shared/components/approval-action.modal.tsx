// src/features/shared/components/approval-action.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Field } from "@/design-system/components/input/field/field";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import type {
  ApprovalActionFormValues,
  ApprovalActionModalProps,
} from "@/features/shared/types/approval-action-modal.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const buildSchema = (isReject: boolean) =>
  z.object({
    note: isReject
      ? z
          .string()
          .trim()
          .min(3, "Alasan penolakan wajib diisi minimal 3 karakter.")
      : z.string().trim().max(500, "Catatan maksimal 500 karakter."),
  });

export const ApprovalActionModal = (props: ApprovalActionModalProps) => {
  // Props
  const {
    modalKey,
    mode,
    title,
    description,
    confirmLabel,
    isSubmitting = false,
    onConfirm,
  } = props;

  // Derived Values
  const isReject = mode === "reject";
  const resolvedConfirmLabel = confirmLabel ?? (isReject ? "Tolak" : "Setujui");

  // Hooks
  const { isOpen, open, close } = usePopDisclosure({ modalKey });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApprovalActionFormValues>({
    resolver: zodResolver(buildSchema(isReject)),
    defaultValues: { note: "" },
  });

  // Handlers
  const handleClose = () => {
    reset({ note: "" });
    close();
  };

  const onSubmit = handleSubmit(async (values) => {
    await onConfirm(values.note);
    reset({ note: "" });
    close();
  });

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={handleClose}
    >
      <Modal.Backdrop />

      <Modal.Content>
        <VStack as={"form"} onSubmit={onSubmit} w={"full"}>
          <Modal.Header>
            <Modal.Title>{title}</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <VStack gap={4} w={"full"}>
              {description && (
                <P fontSize={"sm"} color={"fg.muted"}>
                  {description}
                </P>
              )}

              <Field
                label={isReject ? "Alasan Penolakan" : "Catatan"}
                optional={!isReject}
                invalid={Boolean(errors.note)}
                errorText={errors.note?.message}
                w={"full"}
              >
                <Textarea
                  {...register("note")}
                  w={"full"}
                  rows={3}
                  placeholder={
                    isReject
                      ? "Tuliskan alasan penolakan dengan jelas..."
                      : "Tambahkan catatan bila diperlukan..."
                  }
                />
              </Field>
            </VStack>
          </Modal.Body>

          <Modal.Footer>
            <Modal.ActionContainer>
              <Button
                type={"submit"}
                primary={!isReject}
                colorPalette={isReject ? "red" : undefined}
                loading={isSubmitting}
              >
                {resolvedConfirmLabel}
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
        </VStack>
      </Modal.Content>
    </Modal.Root>
  );
};
