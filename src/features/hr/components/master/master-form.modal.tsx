// src/features/hr/components/master/master-form.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import type { MasterFormModalProps } from "@/features/hr/types/master/master-ui.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

export const MasterFormModal = (props: MasterFormModalProps) => {
  // Props
  const {
    modalKey,
    title,
    submitLabel = "Simpan",
    fields,
    initialValues,
    isSubmitting = false,
    onSubmitValues,
  } = props;

  // Hooks
  const { isOpen, open, close } = usePopDisclosure({ modalKey });

  // Derived Values
  const schema = useMemo(() => {
    const shape: Record<string, z.ZodTypeAny> = {};
    for (const field of fields) {
      if (field.type === "switch") {
        shape[field.name] = z.boolean();
      } else if (field.type === "number") {
        let numSchema = z.coerce.number();
        if (field.min !== undefined) {
          numSchema = numSchema.min(
            field.min,
            `${field.label} minimal ${field.min}`,
          );
        }
        if (field.max !== undefined) {
          numSchema = numSchema.max(
            field.max,
            `${field.label} maksimal ${field.max}`,
          );
        }
        shape[field.name] = numSchema;
      } else {
        const strSchema = z.string().trim();
        shape[field.name] = field.optional
          ? strSchema
          : strSchema.min(1, `${field.label} wajib diisi.`);
      }
    }
    return z.object(shape);
  }, [fields]);

  const defaultValues = useMemo<
    Record<string, string | number | boolean>
  >(() => {
    const result: Record<string, string | number | boolean> = {};
    for (const field of fields) {
      const incoming = initialValues?.[field.name];
      if (field.type === "switch") {
        result[field.name] =
          typeof incoming === "boolean"
            ? incoming
            : Boolean(field.defaultValue ?? true);
      } else if (field.type === "number") {
        result[field.name] =
          typeof incoming === "number"
            ? incoming
            : Number(field.defaultValue ?? 0);
      } else {
        result[field.name] =
          incoming !== undefined && incoming !== null
            ? String(incoming)
            : String(field.defaultValue ?? "");
      }
    }
    return result;
  }, [fields, initialValues]);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Record<string, string | number | boolean>>({
    resolver: zodResolver(schema) as never,
    values: defaultValues,
  });

  // Handlers
  const handleClose = () => {
    reset(defaultValues);
    close();
  };

  const onSubmit = handleSubmit(async (values) => {
    await onSubmitValues(values);
    reset(defaultValues);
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
              {fields.map((field) => {
                const errorMsg = errors[field.name]?.message as
                  string | undefined;

                if (field.type === "textarea") {
                  return (
                    <Field
                      key={field.name}
                      label={field.label}
                      optional={field.optional}
                      invalid={Boolean(errorMsg)}
                      errorText={errorMsg}
                      w={"full"}
                    >
                      <Textarea
                        {...register(field.name)}
                        w={"full"}
                        rows={3}
                        placeholder={field.placeholder}
                      />
                    </Field>
                  );
                }

                if (field.type === "select") {
                  return (
                    <Field
                      key={field.name}
                      label={field.label}
                      optional={field.optional}
                      invalid={Boolean(errorMsg)}
                      errorText={errorMsg}
                      w={"full"}
                    >
                      <Controller
                        name={field.name}
                        control={control}
                        render={({ field: ctrl }) => (
                          <FocusSelectInput
                            modalKey={`${modalKey}.${field.name}`}
                            options={field.options ?? []}
                            value={String(ctrl.value ?? "")}
                            onValueChange={(val) => ctrl.onChange(val ?? "")}
                            placeholder={
                              field.placeholder ?? `Pilih ${field.label}`
                            }
                            w={"full"}
                          />
                        )}
                      />
                    </Field>
                  );
                }

                if (field.type === "switch") {
                  return (
                    <Controller
                      key={field.name}
                      name={field.name}
                      control={control}
                      render={({ field: ctrl }) => (
                        <HStack
                          align={"center"}
                          justify={"space-between"}
                          w={"full"}
                          py={1}
                        >
                          <P fontSize={"sm"} fontWeight={"medium"}>
                            {field.label}
                          </P>

                          <input
                            type={"checkbox"}
                            checked={Boolean(ctrl.value)}
                            onChange={(e) => ctrl.onChange(e.target.checked)}
                          />
                        </HStack>
                      )}
                    />
                  );
                }

                return (
                  <Field
                    key={field.name}
                    label={field.label}
                    optional={field.optional}
                    invalid={Boolean(errorMsg)}
                    errorText={errorMsg}
                    w={"full"}
                  >
                    <Input
                      {...register(field.name)}
                      type={
                        field.type === "number"
                          ? "number"
                          : field.type === "date"
                            ? "date"
                            : "text"
                      }
                      placeholder={field.placeholder}
                      w={"full"}
                    />
                  </Field>
                );
              })}
            </VStack>
          </Modal.Body>

          <Modal.Footer>
            <Modal.ActionContainer>
              <Button type={"submit"} primary={true} loading={isSubmitting}>
                {submitLabel}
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
