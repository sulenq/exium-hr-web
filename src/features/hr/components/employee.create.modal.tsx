// src/features/hr/components/employee.create.modal.tsx

import { Steps } from "@/design-system/components/disclosure/steps/steps";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import {
  NavModal,
  useNavModalContext,
} from "@/design-system/components/overlay/nav-modal/nav-modal";
import { P } from "@/design-system/components/typography/p/p";
import { EmployeeCreateFooter } from "@/features/hr/components/employee-create/employee-create.footer";
import {
  CreateDomicileEmergencyStep,
  CreateEducationNotesStep,
  CreateIdentityWorkStep,
  CreatePayrollBpjsStep,
} from "@/features/hr/components/employee-create/employee-create.steps";
import {
  CREATE_DESKTOP_FOOTER_SCROLL_PB_PX,
  CREATE_MOBILE_FOOTER_SCROLL_PB_PX,
  CREATE_STEP_1_FIELDS,
  EMPLOYEE_CREATE_DEFAULT_VALUES,
  createEmployeeCreateSchema,
  getCreateSteps,
} from "@/features/hr/constants/employee-create.constant";
import { EMPLOYEE_FORM_CONTENT_MAX_W } from "@/features/hr/constants/employee-form.constant";
import type {
  EmployeeCreateFormValues,
  EmployeeCreateModalProps,
} from "@/features/hr/types/employee-create.type";
import { t } from "@/shared/libs/i18n";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

const EmployeeCreateModalInner = (
  props: Omit<EmployeeCreateModalProps, "children">,
) => {
  // Props
  const { modalKey, isSubmitting = false, onSubmitCreate } = props;

  // Contexts
  const { close, isSmallViewport } = useNavModalContext();

  // Derived Values
  const steps = getCreateSteps();
  const schema = useMemo(() => createEmployeeCreateSchema(), []);

  // Hooks
  const {
    control,
    register,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeCreateFormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPLOYEE_CREATE_DEFAULT_VALUES,
  });

  // States
  const [step, setStep] = useState(0);

  // Derived Values
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const activeStep = steps[step];
  const isFirstStep = step === 0;
  const isLastStep = step === steps.length - 1;
  const progressValue = ((step + 1) / steps.length) * 100;
  const scrollPbPx = isSmallViewport
    ? CREATE_MOBILE_FOOTER_SCROLL_PB_PX
    : CREATE_DESKTOP_FOOTER_SCROLL_PB_PX;

  // Handlers
  const handleReset = () => {
    reset(EMPLOYEE_CREATE_DEFAULT_VALUES);
    setStep(0);
  };

  const handleClose = () => {
    handleReset();
    close();
  };

  const handleGoToStep = async (nextStep: number) => {
    if (nextStep === step) return;
    if (nextStep > 0 && step === 0) {
      const valid = await trigger(CREATE_STEP_1_FIELDS);
      if (!valid) return;
    }
    setStep(Math.max(0, Math.min(steps.length - 1, nextStep)));
  };

  const submitForm = handleSubmit(async (values) => {
    await onSubmitCreate(values);
    handleReset();
    close();
  });

  const handleQuickSave = async () => {
    const valid = await trigger(CREATE_STEP_1_FIELDS);
    if (!valid) {
      setStep(0);
      return;
    }
    await submitForm();
  };

  return (
    <NavModal.Content>
      <NavModal.Sidebar display={{ base: "none", lg: "flex" }}>
        <NavModal.SidebarHeader justify={"center"}>
          <P fontWeight={"medium"} textAlign={"center"} lineClamp={1}>
            {t["hr.employee_create.title"]()}
          </P>
        </NavModal.SidebarHeader>

        <NavModal.SidebarBody p={4} pt={2}>
          <Steps.Root
            orientation={"vertical"}
            step={step}
            count={steps.length}
            onStepChange={(e) => {
              void handleGoToStep(e.step);
            }}
            w={"full"}
          >
            <Steps.List w={"full"}>
              {steps.map((item, idx) => (
                <Steps.Item key={item.title} index={idx} w={"full"}>
                  <Steps.Trigger
                    w={"full"}
                    cursor={"pointer"}
                    textAlign={"left"}
                    alignItems={"flex-start"}
                    gap={3}
                  >
                    <Steps.Indicator flexShrink={0} />

                    <VStack flex={1} minW={0} gap={1}>
                      <Steps.Title fontWeight={"medium"} lineClamp={1}>
                        {item.title}
                      </Steps.Title>

                      <Steps.Description
                        fontSize={"sm"}
                        color={"fg.subtle"}
                        lineClamp={1}
                      >
                        {item.shortDesc}
                      </Steps.Description>
                    </VStack>
                  </Steps.Trigger>

                  {idx < steps.length - 1 && <Steps.Separator />}
                </Steps.Item>
              ))}
            </Steps.List>
          </Steps.Root>
        </NavModal.SidebarBody>

        <NavModal.SidebarFooter p={4}>
          <VStack gap={2} w={"full"}>
            <HStack justify={"space-between"} align={"center"} w={"full"}>
              <P fontSize={"sm"} color={"fg.muted"}>
                {t["hr.employee_create.step_progress"]({
                  current: step + 1,
                  total: steps.length,
                })}
              </P>

              <P
                fontSize={"sm"}
                color={"fg.subtle"}
                fontVariantNumeric={"tabular-nums"}
              >
                {`${Math.round(progressValue)}%`}
              </P>
            </HStack>

            <SegmentedProgress
              value={step + 1}
              max={steps.length}
              size={"xs"}
            />
          </VStack>
        </NavModal.SidebarFooter>
      </NavModal.Sidebar>

      <NavModal.Page pos={"relative"}>
        <NavModal.PageHeader flexShrink={0}>
          <HStack w={"modalControlsW"} />

          <P fontWeight={"medium"} textAlign={"center"} lineClamp={1}>
            {activeStep.title}
          </P>

          <HStack
            justify={"end"}
            gap={3}
            w={"modalControlsW"}
            pr={[0, null, 1.5]}
          >
            {!isSmallViewport && <Modal.FullscreenButton pos={"static"} />}

            <Modal.CloseButton closeTriggerProps={{ pos: "static" }} />
          </HStack>
        </NavModal.PageHeader>

        <VStack
          display={{ base: "flex", lg: "none" }}
          gap={2}
          px={{ base: 4, lg: 6 }}
          pb={3}
          w={"full"}
          flexShrink={0}
        >
          <HStack justify={"space-between"} align={"center"} gap={2}>
            <P fontSize={"sm"} color={"fg.muted"}>
              {t["hr.employee_create.step_progress"]({
                current: step + 1,
                total: steps.length,
              })}
            </P>

            <P fontSize={"sm"} color={"fg.subtle"}>
              {activeStep.shortDesc}
            </P>
          </HStack>

          <SegmentedProgress value={step + 1} max={steps.length} size={"xs"} />
        </VStack>

        <NavModal.PageBody
          align={"center"}
          px={{ base: 4, lg: 6 }}
          pt={1}
          pb={`${scrollPbPx}px`}
        >
          <VStack gap={6} w={"full"} maxW={EMPLOYEE_FORM_CONTENT_MAX_W}>
            {step === 0 && (
              <CreateIdentityWorkStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
                selectedStatus={selectedStatus}
              />
            )}

            {step === 1 && (
              <CreatePayrollBpjsStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}

            {step === 2 && (
              <CreateDomicileEmergencyStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}

            {step === 3 && (
              <CreateEducationNotesStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}
          </VStack>
        </NavModal.PageBody>

        <EmployeeCreateFooter
          isSmallViewport={isSmallViewport}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          isSubmitting={isSubmitting}
          onCancel={handleClose}
          onBack={() => {
            void handleGoToStep(step - 1);
          }}
          onNext={() => {
            void handleGoToStep(step + 1);
          }}
          onQuickSave={() => {
            void handleQuickSave();
          }}
          onSubmit={() => {
            void submitForm();
          }}
        />
      </NavModal.Page>
    </NavModal.Content>
  );
};

export const EmployeeCreateModal = (props: EmployeeCreateModalProps) => {
  // Props
  const { modalKey, children, isSubmitting = false, onSubmitCreate } = props;

  return (
    <NavModal.Root modalKey={modalKey} splitMode={"content-only-mobile"}>
      {children && (
        <NavModal.Trigger asChild={true}>{children}</NavModal.Trigger>
      )}

      <EmployeeCreateModalInner
        modalKey={modalKey}
        isSubmitting={isSubmitting}
        onSubmitCreate={onSubmitCreate}
      />
    </NavModal.Root>
  );
};
