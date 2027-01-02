// src/features/hr/components/employee-edit.modal.tsx

import { IconButton } from "@/design-system/components/button/button/button";
import { ConfirmationTrigger } from "@/design-system/components/feedback/confirmation-trigger/confirmation-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { NavButton } from "@/design-system/components/navigation/nav/nav.button";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import {
  NavModal,
  useNavModalContext,
} from "@/design-system/components/overlay/nav-modal/nav-modal";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import { EmployeeEditFooter } from "@/features/hr/components/employee-edit/employee-edit.footer";
import {
  EditDomicileEmergencyStep,
  EditEducationNotesStep,
  EditIdentityWorkStep,
  EditPayrollBpjsStep,
} from "@/features/hr/components/employee-edit/employee-edit.steps";
import { HrEmployeeIdentity } from "@/features/hr/components/hr.employee-identity";
import {
  EDIT_DESKTOP_FOOTER_SCROLL_PB_PX,
  EDIT_MOBILE_FOOTER_SCROLL_PB_PX,
  EDIT_STEPS,
  EMPLOYEE_EDIT_SCHEMA,
  buildEmployeeEditDefaultValues,
} from "@/features/hr/constants/employee-edit.constant";
import { useUpdateEmployeeMutation } from "@/features/hr/hooks/use-employees.query";
import type {
  EmployeeEditFormValues,
  EmployeeEditModalProps,
} from "@/features/hr/types/employee-edit.type";
import type { EmployeeStatus } from "@/features/hr/types/employees.type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CaretLeftIcon,
  CheckCircleIcon,
  CopyIcon,
  ProhibitIcon,
} from "@phosphor-icons/react";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

const EmployeeEditModalInner = (
  props: Omit<EmployeeEditModalProps, "children">,
) => {
  // Props
  const { modalKey, employee, isSubmitting, onSubmitEdit } = props;

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Contexts
  const { activeKey, setActiveKey, back, close, isSmallViewport } =
    useNavModalContext();

  // Derived Values
  const defaultValues = useMemo(
    () => buildEmployeeEditDefaultValues(employee),
    [employee],
  );

  // Hooks
  const updateMutation = useUpdateEmployeeMutation();
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EmployeeEditFormValues>({
    resolver: zodResolver(EMPLOYEE_EDIT_SCHEMA),
    defaultValues,
    values: defaultValues,
    resetOptions: {
      keepDirtyValues: true,
    },
  });

  // Derived Values
  const parsedStep = activeKey !== null ? Number(activeKey) : 0;
  const step = Number.isNaN(parsedStep)
    ? 0
    : Math.max(0, Math.min(EDIT_STEPS.length - 1, parsedStep));
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const currentStatus = (selectedStatus || employee.status) as EmployeeStatus;
  const activeStep = EDIT_STEPS[step];
  const pending = isSubmitting ?? updateMutation.isPending;
  const scrollPbPx = isSmallViewport
    ? EDIT_MOBILE_FOOTER_SCROLL_PB_PX
    : EDIT_DESKTOP_FOOTER_SCROLL_PB_PX;

  const quickActions = [
    ...(currentStatus !== "active"
      ? [
          {
            key: "activate",
            label: "Aktifkan",
            icon: CheckCircleIcon,
            colorPalette: "green",
            nextStatus: "active" as EmployeeStatus,
            confirmTitle: `Aktifkan ${employee.name}?`,
            confirmDesc:
              "Status karyawan akan dikembalikan menjadi Aktif dan dapat mengakses sistem.",
            confirmLabel: "Aktifkan",
            successMessage: `${employee.name} berhasil diaktifkan kembali.`,
          },
        ]
      : []),
    ...(currentStatus !== "inactive"
      ? [
          {
            key: "deactivate",
            label: "Nonaktifkan",
            icon: ProhibitIcon,
            colorPalette: "red",
            nextStatus: "inactive" as EmployeeStatus,
            confirmTitle: `Nonaktifkan ${employee.name}?`,
            confirmDesc:
              "Karyawan akan berstatus Nonaktif dan tidak lagi muncul sebagai personel aktif.",
            confirmLabel: "Nonaktifkan",
            successMessage: `${employee.name} berhasil dinonaktifkan.`,
          },
        ]
      : []),
  ];

  // Handlers
  const handleClose = () => {
    reset(defaultValues);
    close();
  };

  const handleCopyNip = async () => {
    try {
      await navigator.clipboard.writeText(employee.nip);
      toast.success("NIP disalin.");
    } catch {
      toast.error("Gagal menyalin NIP.");
    }
  };

  const handleQuickStatusChange = async (
    nextStatus: EmployeeStatus,
    successMessage: string,
  ) => {
    await updateMutation.mutateAsync({
      id: employee.id,
      payload: { status: nextStatus },
    });
    setValue("employmentStatus", nextStatus, { shouldDirty: false });
    toast.success(successMessage);
  };

  const submitForm = handleSubmit(async (values) => {
    if (onSubmitEdit) {
      await onSubmitEdit(values);
    } else {
      await updateMutation.mutateAsync({
        id: employee.id,
        payload: {
          nip: values.nip || undefined,
          name: values.name,
          email: values.email || undefined,
          role: values.role,
          department: values.department,
          branch: values.branch,
          phone: values.phone || undefined,
          joinDate: values.joinDate || undefined,
          contractEndDate: values.contractEndDate || undefined,
          lastEducationInstitution:
            values.lastEducationInstitution || undefined,
          lastEducationMajor: values.lastEducationMajor || undefined,
          status: values.employmentStatus as EmployeeStatus,
        },
      });
      toast.success(`Data ${values.name} berhasil diperbarui.`);
    }
    close();
  });

  return (
    <NavModal.Content h={isSmallViewport ? "full" : "min(680px, 85vh)"}>
      <NavModal.Sidebar>
        <NavModal.SidebarHeader justify={"space-between"}>
          <HStack w={isSmallViewport ? "modalControlsW" : undefined} />

          <P fontWeight={"medium"} textAlign={"center"} lineClamp={1}>
            {"Edit Karyawan"}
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

        <NavModal.SidebarBody gap={4}>
          <VStack flex={1} gap={1} w={"full"}>
            {EDIT_STEPS.map((item, idx) => {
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

          <VStack gap={3} w={"full"}>
            <VStack gap={1} w={"full"}>
              <NavButton
                type={"button"}
                variant={"ghost"}
                w={"full"}
                rounded={radii.component}
                color={"fg"}
                _hover={{ bg: "bg.muted" }}
                onClick={() => {
                  void handleCopyNip();
                }}
              >
                <AppIcon icon={CopyIcon} color={"fg"} />

                <P color={"fg"} lineClamp={1} noTooltip={true}>
                  {"Salin NIP"}
                </P>
              </NavButton>

              {quickActions.map((action) => (
                <ConfirmationTrigger
                  key={action.key}
                  modalKey={`${modalKey}.quick-${action.key}`}
                  title={action.confirmTitle}
                  description={action.confirmDesc}
                  confirmLabel={action.confirmLabel}
                  colorPalette={action.colorPalette}
                  onConfirm={() =>
                    handleQuickStatusChange(
                      action.nextStatus,
                      action.successMessage,
                    )
                  }
                >
                  <NavButton
                    type={"button"}
                    variant={"ghost"}
                    w={"full"}
                    rounded={radii.component}
                    color={"fg"}
                    _hover={{ bg: "bg.muted" }}
                    disabled={pending}
                  >
                    <AppIcon icon={action.icon} color={"fg"} />

                    <P color={"fg"} lineClamp={1} noTooltip={true}>
                      {action.label}
                    </P>
                  </NavButton>
                </ConfirmationTrigger>
              ))}
            </VStack>

            <Separator />

            <Box px={2} pb={2} w={"full"}>
              <HrEmployeeIdentity
                name={employee.name}
                subtitle={`${employee.nip} • ${employee.role}`}
              />
            </Box>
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
              <EditIdentityWorkStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
                selectedStatus={selectedStatus}
              />
            )}

            {step === 1 && (
              <EditPayrollBpjsStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}

            {step === 2 && (
              <EditDomicileEmergencyStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}

            {step === 3 && (
              <EditEducationNotesStep
                modalKey={modalKey}
                control={control}
                register={register}
                errors={errors}
              />
            )}
          </VStack>
        </NavModal.PageBody>

        <EmployeeEditFooter
          isSmallViewport={isSmallViewport}
          isSubmitting={pending}
          onCancel={handleClose}
          onSubmit={() => {
            void submitForm();
          }}
        />
      </NavModal.Page>
    </NavModal.Content>
  );
};

export const EmployeeEditModal = (props: EmployeeEditModalProps) => {
  // Props
  const { modalKey, employee, children, isSubmitting, onSubmitEdit } = props;

  return (
    <NavModal.Root modalKey={modalKey} splitMode={"drilldown"} size={"4xl"}>
      {children && (
        <NavModal.Trigger asChild={true}>{children}</NavModal.Trigger>
      )}

      <EmployeeEditModalInner
        modalKey={modalKey}
        employee={employee}
        isSubmitting={isSubmitting}
        onSubmitEdit={onSubmitEdit}
      />
    </NavModal.Root>
  );
};
