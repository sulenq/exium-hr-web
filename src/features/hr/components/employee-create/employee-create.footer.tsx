// src/features/hr/components/employee-create/employee-create.footer.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeBlurEffectsEnabled,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import {
  CREATE_FOOTER_BOTTOM_PX,
  CREATE_FOOTER_SURFACE,
} from "@/features/hr/constants/employee-create.constant";
import { EMPLOYEE_FORM_CONTENT_MAX_W } from "@/features/hr/constants/employee-form.constant";
import type { EmployeeCreateFooterProps } from "@/features/hr/types/employee-create.type";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
} from "@phosphor-icons/react";

export const EmployeeCreateFooter = (props: EmployeeCreateFooterProps) => {
  // Props
  const {
    isSmallViewport,
    isFirstStep,
    isLastStep,
    isSubmitting,
    onCancel,
    onBack,
    onNext,
    onQuickSave,
    onSubmit,
  } = props;

  // Stores
  const radii = useThemeRadii();
  const blurEnabled = useThemeBlurEffectsEnabled();

  // Derived Values
  const activeSurface = blurEnabled ? CREATE_FOOTER_SURFACE : "solid";
  const isSolid = activeSurface === "solid";

  return (
    <VStack
      pos={"absolute"}
      left={0}
      right={0}
      bottom={`${CREATE_FOOTER_BOTTOM_PX}px`}
      zIndex={2}
      align={"center"}
      w={"full"}
      px={{ base: 4, lg: 6 }}
      pointerEvents={"none"}
    >
      <VStack
        layerStyle={isSolid ? undefined : activeSurface}
        bg={isSolid ? "bg.body" : undefined}
        w={"full"}
        maxW={EMPLOYEE_FORM_CONTENT_MAX_W}
        p={3}
        rounded={radii.container}
        gap={2}
        pointerEvents={"auto"}
      >
        {isSmallViewport && (
          <>
            {!isLastStep && (
              <Button
                type={"button"}
                primary={true}
                w={"full"}
                onClick={onNext}
              >
                {"Lanjut"}
                <AppIcon icon={CaretRightIcon} />
              </Button>
            )}

            {isLastStep && (
              <Button
                type={"button"}
                primary={true}
                w={"full"}
                loading={isSubmitting}
                onClick={onSubmit}
              >
                <AppIcon icon={CheckIcon} />
                {"Simpan Karyawan"}
              </Button>
            )}

            <HStack gap={2} w={"full"}>
              {isFirstStep && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  flex={1}
                  disabled={isSubmitting}
                  onClick={onCancel}
                >
                  {"Batal"}
                </Button>
              )}

              {!isFirstStep && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  flex={1}
                  disabled={isSubmitting}
                  onClick={onBack}
                >
                  <AppIcon icon={CaretLeftIcon} />
                  {"Kembali"}
                </Button>
              )}

              {!isLastStep && (
                <Button
                  type={"button"}
                  variant={"ghost"}
                  flex={1}
                  loading={isSubmitting}
                  onClick={onQuickSave}
                >
                  {"Lengkapi Nanti"}
                </Button>
              )}
            </HStack>
          </>
        )}

        {!isSmallViewport && (
          <HStack justify={"space-between"} align={"center"} w={"full"} gap={3}>
            {isFirstStep && (
              <Button
                type={"button"}
                variant={"ghost"}
                disabled={isSubmitting}
                onClick={onCancel}
              >
                {"Batal"}
              </Button>
            )}

            {!isFirstStep && (
              <Button
                type={"button"}
                variant={"ghost"}
                disabled={isSubmitting}
                onClick={onBack}
              >
                <AppIcon icon={CaretLeftIcon} />
                {"Kembali"}
              </Button>
            )}

            <HStack gap={2} flexShrink={0}>
              {!isLastStep && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  loading={isSubmitting}
                  onClick={onQuickSave}
                >
                  {"Lengkapi Nanti"}
                </Button>
              )}

              {!isLastStep && (
                <Button type={"button"} primary={true} onClick={onNext}>
                  {"Lanjut"}
                  <AppIcon icon={CaretRightIcon} />
                </Button>
              )}

              {isLastStep && (
                <Button
                  type={"button"}
                  primary={true}
                  loading={isSubmitting}
                  onClick={onSubmit}
                >
                  <AppIcon icon={CheckIcon} />
                  {"Simpan Karyawan"}
                </Button>
              )}
            </HStack>
          </HStack>
        )}
      </VStack>
    </VStack>
  );
};
