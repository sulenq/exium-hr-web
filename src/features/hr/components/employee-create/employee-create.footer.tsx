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
import type { EmployeeCreateFooterProps } from "@/features/hr/types/employee-create.type";
import { CheckIcon } from "@phosphor-icons/react";

export const EmployeeCreateFooter = (props: EmployeeCreateFooterProps) => {
  // Props
  const { isSmallViewport, isSubmitting, onCancel, onQuickSave, onSubmit } =
    props;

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
      w={"full"}
      px={{ base: 4, lg: 6 }}
      pointerEvents={"none"}
    >
      <VStack
        layerStyle={isSolid ? undefined : activeSurface}
        bg={isSolid ? "bg.body" : undefined}
        w={"full"}
        p={3}
        rounded={radii.container}
        gap={2}
        pointerEvents={"auto"}
      >
        {isSmallViewport && (
          <VStack gap={2} w={"full"}>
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

            <HStack gap={2} w={"full"}>
              <Button
                type={"button"}
                variant={"outline"}
                flex={1}
                disabled={isSubmitting}
                onClick={onCancel}
              >
                {"Batal"}
              </Button>

              <Button
                type={"button"}
                variant={"ghost"}
                flex={1}
                loading={isSubmitting}
                onClick={onQuickSave}
              >
                {"Lengkapi Nanti"}
              </Button>
            </HStack>
          </VStack>
        )}

        {!isSmallViewport && (
          <HStack justify={"space-between"} align={"center"} w={"full"} gap={3}>
            <Button
              type={"button"}
              variant={"ghost"}
              disabled={isSubmitting}
              onClick={onCancel}
            >
              {"Batal"}
            </Button>

            <HStack gap={2} flexShrink={0}>
              <Button
                type={"button"}
                variant={"outline"}
                loading={isSubmitting}
                onClick={onQuickSave}
              >
                {"Lengkapi Nanti"}
              </Button>

              <Button
                type={"button"}
                primary={true}
                loading={isSubmitting}
                onClick={onSubmit}
              >
                <AppIcon icon={CheckIcon} />
                {"Simpan Karyawan"}
              </Button>
            </HStack>
          </HStack>
        )}
      </VStack>
    </VStack>
  );
};
