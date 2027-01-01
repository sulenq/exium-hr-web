// src/features/hr/components/master/master-form.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { NumberInput } from "@/design-system/components/input/number-input/number-input";
import { Switch } from "@/design-system/components/input/switch/switch";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { TimeInput } from "@/design-system/components/input/time-input/time-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import { EmployeeSelect } from "@/features/hr/components/employee-select/employee-select";
import type { MasterFormModalProps } from "@/features/hr/types/master/master-ui.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

export const MasterFormModal = (props: MasterFormModalProps) => {
  // Props
  const {
    modalKey,
    children,
    title,
    submitLabel = "Simpan",
    fields,
    initialValues,
    isSubmitting = false,
    onSubmitValues,
  } = props;

  // Hooks
  const formId = useId();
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
      size={"sm"}
    >
      {children && <Modal.Trigger asChild={true}>{children}</Modal.Trigger>}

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
                      placeholder={field.placeholder}
                      w={"full"}
                    />
                  </Field>
                );
              }

              if (field.type === "employee") {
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
                        <EmployeeSelect
                          modalKey={`${modalKey}.${field.name}`}
                          mode={"single"}
                          title={field.label}
                          value={String(ctrl.value ?? "")}
                          onValueChange={(val) => ctrl.onChange(val)}
                          placeholder={
                            field.placeholder ?? `Pilih ${field.label}`
                          }
                          clearable={Boolean(field.optional)}
                          w={"full"}
                        />
                      )}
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
                        />
                      )}
                    />
                  </Field>
                );
              }

              if (field.type === "time") {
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
                        <TimeInput
                          name={ctrl.name}
                          value={ctrl.value ? String(ctrl.value) : null}
                          withSeconds={false}
                          title={field.label}
                          placeholder={field.placeholder}
                          onValueChange={(val) => ctrl.onChange(val ?? "")}
                          onBlur={ctrl.onBlur}
                        />
                      )}
                    />
                  </Field>
                );
              }

              if (field.type === "date") {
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
                        <DateInput
                          modalKey={`${modalKey}.${field.name}`}
                          name={ctrl.name}
                          value={ctrl.value ? String(ctrl.value) : null}
                          onValueChange={(val) => ctrl.onChange(val ?? "")}
                          onBlur={ctrl.onBlur}
                        />
                      )}
                    />
                  </Field>
                );
              }

              if (field.type === "number") {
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
                        <NumberInput
                          value={
                            ctrl.value === undefined || ctrl.value === null
                              ? ""
                              : String(ctrl.value)
                          }
                          min={field.min}
                          max={field.max}
                          placeholder={field.placeholder}
                          onValueChange={({ value }) => {
                            ctrl.onChange(Number.isNaN(value) ? 0 : value);
                          }}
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

                        <Switch
                          checked={Boolean(ctrl.value)}
                          onCheckedChange={(e) => ctrl.onChange(e.checked)}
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
            <Button
              type={"submit"}
              form={formId}
              primary={true}
              loading={isSubmitting}
            >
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
      </Modal.Content>
    </Modal.Root>
  );
};
