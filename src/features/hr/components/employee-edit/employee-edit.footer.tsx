// src/features/hr/components/employee-edit/employee-edit.footer.tsx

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
  EDIT_FOOTER_BOTTOM_PX,
  EDIT_FOOTER_SURFACE,
} from "@/features/hr/constants/employee-edit.constant";
import { EMPLOYEE_FORM_CONTENT_MAX_W } from "@/features/hr/constants/employee-form.constant";
import type { EmployeeEditFooterProps } from "@/features/hr/types/employee-edit.type";
import { t } from "@/shared/libs/i18n";
import { CheckIcon } from "@phosphor-icons/react";

export const EmployeeEditFooter = (props: EmployeeEditFooterProps) => {
  // Props
  const { isSmallViewport, isSubmitting, onCancel, onSubmit } = props;

  // Stores
  const radii = useThemeRadii();
  const blurEnabled = useThemeBlurEffectsEnabled();

  // Derived Values
  const activeSurface = blurEnabled ? EDIT_FOOTER_SURFACE : "solid";
  const isSolid = activeSurface === "solid";

  return (
    <VStack
      pos={"absolute"}
      left={0}
      right={0}
      bottom={`${EDIT_FOOTER_BOTTOM_PX}px`}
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
          <VStack gap={2} w={"full"}>
            <Button
              type={"button"}
              primary={true}
              w={"full"}
              loading={isSubmitting}
              onClick={onSubmit}
            >
              <AppIcon icon={CheckIcon} />
              {t["hr.employee_form.actions.save_edit"]()}
            </Button>

            <Button
              type={"button"}
              variant={"outline"}
              w={"full"}
              disabled={isSubmitting}
              onClick={onCancel}
            >
              {t["hr.employee_form.actions.cancel"]()}
            </Button>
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
              {t["hr.employee_form.actions.cancel"]()}
            </Button>

            <Button
              type={"button"}
              primary={true}
              loading={isSubmitting}
              onClick={onSubmit}
            >
              <AppIcon icon={CheckIcon} />
              {t["hr.employee_form.actions.save_edit"]()}
            </Button>
          </HStack>
        )}
      </VStack>
    </VStack>
  );
};
