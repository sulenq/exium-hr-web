// src/features/hr/components/employee-edit.modal.tsx

import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import {
  NavModal,
  useNavModalContext,
} from "@/design-system/components/overlay/nav-modal/nav-modal";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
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
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

const EmployeeEditModalInner = (
  props: Omit<EmployeeEditModalProps, "children">,
) => {
  // Props
  const { modalKey, employee, isSubmitting, onSubmitEdit } = props;

  // Stores
  const radii = useThemeRadii();

  // Contexts
  const { close, isSmallViewport } = useNavModalContext();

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
    formState: { errors },
  } = useForm<EmployeeEditFormValues>({
    resolver: zodResolver(EMPLOYEE_EDIT_SCHEMA),
    defaultValues,
    values: defaultValues,
    resetOptions: {
      keepDirtyValues: true,
    },
  });

  // States
  const [step, setStep] = useState(0);

  // Derived Values
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const activeStep = EDIT_STEPS[step];
  const pending = isSubmitting ?? updateMutation.isPending;
  const scrollPbPx = isSmallViewport
    ? EDIT_MOBILE_FOOTER_SCROLL_PB_PX
    : EDIT_DESKTOP_FOOTER_SCROLL_PB_PX;

  // Handlers
  const handleClose = () => {
    reset(defaultValues);
    setStep(0);
    close();
  };

  const submitForm = handleSubmit(async (values) => {
    if (onSubmitEdit) {
      await onSubmitEdit(values);
    } else {
      await updateMutation.mutateAsync({
        id: employee.id,
        payload: {
          name: values.name,
          role: values.role,
          department: values.department,
          branch: values.branch,
          phone: values.phone || undefined,
          contractEndDate: values.contractEndDate || undefined,
          lastEducationInstitution:
            values.lastEducationInstitution || undefined,
          lastEducationMajor: values.lastEducationMajor || undefined,
          status: values.employmentStatus as EmployeeStatus,
        },
      });
      toast.success(`Data ${values.name} berhasil diperbarui.`);
    }
    setStep(0);
    close();
  });

  return (
    <NavModal.Content h={isSmallViewport ? "full" : "min(680px, 85vh)"}>
      <NavModal.Sidebar display={{ base: "none", lg: "flex" }}>
        <NavModal.SidebarHeader justify={"center"}>
          <P fontWeight={"medium"} textAlign={"center"} lineClamp={1}>
            {"Edit Karyawan"}
          </P>
        </NavModal.SidebarHeader>

        <NavModal.SidebarBody p={4} pt={2} gap={4}>
          <HrEmployeeIdentity
            name={employee.name}
            subtitle={`${employee.nip} • ${employee.role}`}
            colorPalette={employee.colorPalette}
          />

          <VStack gap={1} w={"full"}>
            {EDIT_STEPS.map((item, idx) => {
              const isActive = step === idx;

              return (
                <Box
                  key={item.title}
                  asChild={true}
                  w={"full"}
                  px={3}
                  py={2}
                  textAlign={"left"}
                  rounded={radii.component}
                  bg={isActive ? "bg.subtle" : "transparent"}
                  _hover={{ bg: "bg.subtle" }}
                  cursor={"pointer"}
                  transition={"background-color 120ms ease"}
                >
                  <button type={"button"} onClick={() => setStep(idx)}>
                    <VStack gap={0.5} w={"full"}>
                      <P
                        fontWeight={isActive ? "medium" : "normal"}
                        color={isActive ? "fg" : "fg.muted"}
                        lineClamp={1}
                      >
                        {item.title}
                      </P>

                      <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                        {item.shortDesc}
                      </P>
                    </VStack>
                  </button>
                </Box>
              );
            })}
          </VStack>
        </NavModal.SidebarBody>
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
          gap={3}
          px={4}
          pb={3}
          w={"full"}
          flexShrink={0}
        >
          <HrEmployeeIdentity
            name={employee.name}
            subtitle={`${employee.nip} • ${employee.role}`}
            colorPalette={employee.colorPalette}
          />

          <HStack gap={2} overflowX={"auto"} w={"full"}>
            {EDIT_STEPS.map((item, idx) => {
              const isActive = step === idx;

              return (
                <Box
                  key={item.title}
                  asChild={true}
                  px={3}
                  py={2}
                  flexShrink={0}
                  rounded={radii.component}
                  bg={isActive ? "bg.subtle" : "transparent"}
                  color={isActive ? "fg" : "fg.muted"}
                  cursor={"pointer"}
                >
                  <button type={"button"} onClick={() => setStep(idx)}>
                    <P fontSize={"sm"} whiteSpace={"nowrap"}>
                      {item.title}
                    </P>
                  </button>
                </Box>
              );
            })}
          </HStack>
        </VStack>

        <NavModal.PageBody
          px={{ base: 4, lg: 6 }}
          pt={1}
          pb={`${scrollPbPx}px`}
        >
          <VStack gap={6} w={"full"}>
            <P fontSize={"sm"} color={"fg.muted"} mx={4}>
              {activeStep.helper}
            </P>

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
    <NavModal.Root
      modalKey={modalKey}
      splitMode={"content-only-mobile"}
      size={"4xl"}
    >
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
