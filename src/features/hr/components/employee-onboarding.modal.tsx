// src/features/hr/components/employee-onboarding.modal.tsx

import { Steps } from "@/design-system/components/disclosure/steps/steps";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { VScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import { useIsSmallViewport } from "@/design-system/hooks/use-is-small-viewport";
import { EmployeeOnboardingFooter } from "@/features/hr/components/employee-onboarding/employee-onboarding.footer";
import {
  DomicileEmergencyStep,
  EducationNotesStep,
  IdentityWorkStep,
  PayrollBpjsStep,
} from "@/features/hr/components/employee-onboarding/employee-onboarding.steps";
import {
  DESKTOP_FOOTER_SCROLL_PB_PX,
  EMPLOYEE_ONBOARDING_DEFAULT_VALUES,
  EMPLOYEE_ONBOARDING_SCHEMA,
  MOBILE_FOOTER_SCROLL_PB_PX,
  ONBOARDING_STEP_1_FIELDS,
  ONBOARDING_STEPS,
} from "@/features/hr/constants/employee-onboarding.constant";
import type {
  EmployeeOnboardingFormValues,
  EmployeeOnboardingModalProps,
} from "@/features/hr/types/employee-submenus.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

export const EmployeeOnboardingModal = (
  props: EmployeeOnboardingModalProps,
) => {
  // Props
  const {
    modalKey,
    children,
    isSubmitting = false,
    onSubmitOnboarding,
  } = props;

  // Hooks
  const isSmallViewport = useIsSmallViewport();
  const { isOpen, open, close } = usePopDisclosure({ modalKey });
  const {
    control,
    register,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeOnboardingFormValues>({
    resolver: zodResolver(EMPLOYEE_ONBOARDING_SCHEMA),
    defaultValues: EMPLOYEE_ONBOARDING_DEFAULT_VALUES,
  });

  // States
  const [step, setStep] = useState(0);

  // Derived Values
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const activeStep = ONBOARDING_STEPS[step];
  const isFirstStep = step === 0;
  const isLastStep = step === ONBOARDING_STEPS.length - 1;
  const progressValue = ((step + 1) / ONBOARDING_STEPS.length) * 100;
  const scrollPbPx = isSmallViewport
    ? MOBILE_FOOTER_SCROLL_PB_PX
    : DESKTOP_FOOTER_SCROLL_PB_PX;

  // Handlers
  const handleClose = () => {
    reset(EMPLOYEE_ONBOARDING_DEFAULT_VALUES);
    setStep(0);
    close();
  };

  const handleGoToStep = async (nextStep: number) => {
    if (nextStep === step) return;
    if (nextStep > 0 && step === 0) {
      const valid = await trigger(ONBOARDING_STEP_1_FIELDS);
      if (!valid) return;
    }
    setStep(Math.max(0, Math.min(ONBOARDING_STEPS.length - 1, nextStep)));
  };

  const submitForm = handleSubmit(async (values) => {
    await onSubmitOnboarding(values);
    reset(EMPLOYEE_ONBOARDING_DEFAULT_VALUES);
    setStep(0);
    close();
  });

  const handleQuickSave = async () => {
    const valid = await trigger(ONBOARDING_STEP_1_FIELDS);
    if (!valid) {
      setStep(0);
      return;
    }
    await submitForm();
  };

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={handleClose}
      size={isSmallViewport ? "full" : "4xl"}
      dialogClickOriginAnimation={true}
      drawerPlacement={"end"}
      drawerSwipeToDismiss={false}
    >
      {children && <Modal.Trigger asChild={true}>{children}</Modal.Trigger>}

      <Modal.Content
        display={"flex"}
        flexDir={"column"}
        overflow={"clip"}
        h={isSmallViewport ? "full" : "min(680px, 85vh)"}
        bg={isSmallViewport ? "bg.canvas" : undefined}
        border={isSmallViewport ? "none" : undefined}
        pb={isSmallViewport ? 0 : undefined}
      >
        <Modal.Body
          display={"flex"}
          flexDir={"column"}
          overflow={"hidden"}
          p={0}
        >
          <HStack flex={1} h={"full"} minH={0} overflow={"clip"}>
            {/* Desktop Split Rail — Vertical Stepper (Settings NavModal pattern) */}
            <VStack
              display={{ base: "none", lg: "flex" }}
              w={"250px"}
              h={"full"}
              flexShrink={0}
              bg={"bg.body"}
              overflow={"hidden"}
            >
              <HStack
                w={"full"}
                h={"headerH"}
                p={2}
                align={"center"}
                justify={"center"}
                flexShrink={0}
              >
                <P fontWeight={"semibold"} textAlign={"center"} lineClamp={1}>
                  {"Tambah Karyawan"}
                </P>
              </HStack>

              <VStack
                flex={1}
                w={"full"}
                minH={0}
                p={4}
                pt={2}
                justify={"space-between"}
                gap={6}
                overflow={"hidden"}
              >
                <Steps.Root
                  orientation={"vertical"}
                  step={step}
                  count={ONBOARDING_STEPS.length}
                  onStepChange={(e) => {
                    void handleGoToStep(e.step);
                  }}
                  w={"full"}
                >
                  <Steps.List w={"full"}>
                    {ONBOARDING_STEPS.map((item, idx) => (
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

                        {idx < ONBOARDING_STEPS.length - 1 && (
                          <Steps.Separator />
                        )}
                      </Steps.Item>
                    ))}
                  </Steps.List>
                </Steps.Root>

                <VStack gap={2} w={"full"} flexShrink={0}>
                  <HStack justify={"space-between"} align={"center"} w={"full"}>
                    <P fontSize={"sm"} color={"fg.muted"}>
                      {`Langkah ${step + 1} dari ${ONBOARDING_STEPS.length}`}
                    </P>

                    <P
                      fontSize={"sm"}
                      color={"fg.subtle"}
                      fontVariantNumeric={"tabular-nums"}
                    >
                      {`${Math.round(progressValue)}%`}
                    </P>
                  </HStack>

                  <Progress.Root value={progressValue}>
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                </VStack>
              </VStack>
            </VStack>

            {/* Main Content Panel */}
            <VStack
              flex={1}
              minW={0}
              h={"full"}
              overflow={"hidden"}
              bg={"bg.canvas"}
              pos={"relative"}
            >
              {/* Centered Header matching Settings NavModal */}
              <HStack
                w={"full"}
                h={"headerH"}
                p={2}
                align={"center"}
                justify={"space-between"}
                flexShrink={0}
              >
                <HStack w={"modalControlsW"} />

                <P fontWeight={"semibold"} textAlign={"center"} lineClamp={1}>
                  {activeStep.title}
                </P>

                <HStack
                  justify={"end"}
                  gap={3}
                  w={"modalControlsW"}
                  pr={[0, null, 1.5]}
                >
                  {!isSmallViewport && (
                    <Modal.FullscreenButton pos={"static"} />
                  )}

                  <Modal.CloseButton closeTriggerProps={{ pos: "static" }} />
                </HStack>
              </HStack>

              {/* Compact Mobile & Tablet Progress Bar */}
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
                    {`Langkah ${step + 1} dari ${ONBOARDING_STEPS.length}`}
                  </P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {activeStep.shortDesc}
                  </P>
                </HStack>

                <Progress.Root value={progressValue}>
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
              </VStack>

              {/* Scrollable Step Form Body */}
              <VScrollContainer
                flex={1}
                minH={0}
                w={"full"}
                px={{ base: 4, lg: 6 }}
                pt={1}
                pb={`${scrollPbPx}px`}
              >
                <VStack gap={6} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"} mx={4}>
                    {activeStep.helper}
                  </P>

                  {step === 0 && (
                    <IdentityWorkStep
                      modalKey={modalKey}
                      control={control}
                      register={register}
                      errors={errors}
                      selectedStatus={selectedStatus}
                    />
                  )}

                  {step === 1 && (
                    <PayrollBpjsStep
                      modalKey={modalKey}
                      control={control}
                      register={register}
                      errors={errors}
                    />
                  )}

                  {step === 2 && (
                    <DomicileEmergencyStep
                      modalKey={modalKey}
                      control={control}
                      register={register}
                      errors={errors}
                    />
                  )}

                  {step === 3 && (
                    <EducationNotesStep
                      modalKey={modalKey}
                      control={control}
                      register={register}
                      errors={errors}
                    />
                  )}
                </VStack>
              </VScrollContainer>

              <EmployeeOnboardingFooter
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
            </VStack>
          </HStack>
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
};
