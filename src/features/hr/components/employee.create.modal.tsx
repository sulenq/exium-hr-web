// src/features/hr/components/employee.create.modal.tsx

import { IconButton } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavButton } from "@/design-system/components/navigation/nav/nav.button";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import {
  NavModal,
  useNavModalContext,
} from "@/design-system/components/overlay/nav-modal/nav-modal";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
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
  CREATE_STEPS,
  EMPLOYEE_CREATE_DEFAULT_VALUES,
  EMPLOYEE_CREATE_SCHEMA,
} from "@/features/hr/constants/employee-create.constant";
import type {
  EmployeeCreateFormValues,
  EmployeeCreateModalProps,
} from "@/features/hr/types/employee-create.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { CaretLeftIcon } from "@phosphor-icons/react";
import { useForm, useWatch } from "react-hook-form";

const EmployeeCreateModalInner = (
  props: Omit<EmployeeCreateModalProps, "children">,
) => {
  // Props
  const { modalKey, isSubmitting = false, onSubmitCreate } = props;

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Contexts
  const { activeKey, setActiveKey, back, close, isSmallViewport } =
    useNavModalContext();

  // Hooks
  const {
    control,
    register,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeCreateFormValues>({
    resolver: zodResolver(EMPLOYEE_CREATE_SCHEMA),
    defaultValues: EMPLOYEE_CREATE_DEFAULT_VALUES,
  });

  // Derived Values
  const parsedStep = activeKey !== null ? Number(activeKey) : 0;
  const step = Number.isNaN(parsedStep)
    ? 0
    : Math.max(0, Math.min(CREATE_STEPS.length - 1, parsedStep));
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const activeStep = CREATE_STEPS[step];
  const scrollPbPx = isSmallViewport
    ? CREATE_MOBILE_FOOTER_SCROLL_PB_PX
    : CREATE_DESKTOP_FOOTER_SCROLL_PB_PX;

  // Handlers
  const handleClose = () => {
    reset(EMPLOYEE_CREATE_DEFAULT_VALUES);
    close();
  };

  const submitForm = handleSubmit(async (values) => {
    await onSubmitCreate(values);
    reset(EMPLOYEE_CREATE_DEFAULT_VALUES);
    close();
  });

  const handleQuickSave = async () => {
    const valid = await trigger(CREATE_STEP_1_FIELDS);
    if (!valid) {
      setActiveKey("0");
      return;
    }
    await submitForm();
  };

  return (
    <NavModal.Content h={isSmallViewport ? "full" : "min(680px, 85vh)"}>
      <NavModal.Sidebar>
        <NavModal.SidebarHeader justify={"space-between"}>
          <HStack w={isSmallViewport ? "modalControlsW" : undefined} />

          <P fontWeight={"medium"} textAlign={"center"} lineClamp={1}>
            {"Tambah Karyawan"}
          </P>

          <HStack
            justify={"end"}
            w={isSmallViewport ? "modalControlsW" : undefined}
          >
            {isSmallViewport && (
              <Modal.CloseButton closeTriggerProps={{ pos: "static" }} />
            )}
          </HStack>
        </NavModal.SidebarHeader>

        <NavModal.SidebarBody>
          <VStack flex={1} gap={1} w={"full"}>
            {CREATE_STEPS.map((item, idx) => {
              const isActive = isSmallViewport
                ? activeKey !== null && step === idx
                : step === idx;

              return (
                <NavButton
                  key={item.title}
                  type={"button"}
                  variant={isActive ? "subtle" : "ghost"}
                  w={"full"}
                  rounded={radii.component}
                  color={isActive ? `${colorPalette}.fg` : undefined}
                  _hover={{ bg: "bg.muted" }}
                  onClick={() => setActiveKey(String(idx))}
                >
                  <P
                    fontWeight={isActive ? "medium" : "normal"}
                    color={isActive ? `${colorPalette}.fg` : undefined}
                    lineClamp={1}
                    noTooltip={true}
                  >
                    {item.title}
                  </P>
                </NavButton>
              );
            })}
          </VStack>
        </NavModal.SidebarBody>
      </NavModal.Sidebar>

      <NavModal.Page pos={"relative"}>
        <NavModal.PageHeader flexShrink={0}>
          <HStack w={"modalControlsW"}>
            {isSmallViewport && (
              <IconButton onClick={back} aria-label={"Kembali ke menu"}>
                <AppIcon icon={CaretLeftIcon} />
              </IconButton>
            )}
          </HStack>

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

        <NavModal.PageBody
          px={{ base: 4, lg: 6 }}
          pt={1}
          pb={`${scrollPbPx}px`}
        >
          <VStack gap={6} w={"full"}>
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
          isSubmitting={isSubmitting}
          onCancel={handleClose}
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
    <NavModal.Root modalKey={modalKey} splitMode={"drilldown"} size={"4xl"}>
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
