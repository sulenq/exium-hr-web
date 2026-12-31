// src/features/hr/components/employee-onboarding/employee-onboarding.footer.tsx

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
  ONBOARDING_FOOTER_BOTTOM_PX,
  ONBOARDING_FOOTER_SURFACE,
  ONBOARDING_FOOTER_SURFACE_STYLES,
} from "@/features/hr/constants/employee-onboarding.constant";
import type { EmployeeOnboardingFooterProps } from "@/features/hr/types/employee-submenus.type";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
} from "@phosphor-icons/react";

export const EmployeeOnboardingFooter = (
  props: EmployeeOnboardingFooterProps,
) => {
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
  const activeSurface = blurEnabled ? ONBOARDING_FOOTER_SURFACE : "solid";
  const surfaceProps = ONBOARDING_FOOTER_SURFACE_STYLES[activeSurface];

  return (
    <VStack
      pos={"absolute"}
      left={0}
      right={0}
      bottom={`${ONBOARDING_FOOTER_BOTTOM_PX}px`}
      zIndex={2}
      w={"full"}
      px={{ base: 4, lg: 6 }}
      pointerEvents={"none"}
    >
      <VStack
        layerStyle={"glass"}
        w={"full"}
        p={3}
        rounded={radii.container}
        gap={2}
        pointerEvents={"auto"}
        {...surfaceProps}
      >
        {/* Mobile stacked thumb-friendly footer */}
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

        {/* Desktop & tablet single-row balanced footer */}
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
