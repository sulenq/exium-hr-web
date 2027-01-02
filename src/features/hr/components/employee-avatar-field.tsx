// src/features/hr/components/employee-avatar-field.tsx

import { Button } from "@/design-system/components/button/button/button";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import type { EmployeeAvatarFieldProps } from "@/features/hr/types/employee-form.type";
import { t } from "@/shared/libs/i18n";
import { useRef } from "react";

export const EmployeeAvatarField = (props: EmployeeAvatarFieldProps) => {
  // Props
  const { name, value, onChange } = props;

  // Refs
  const inputRef = useRef<HTMLInputElement>(null);

  // Derived Values
  const previewSrc = value || undefined;

  return (
    <HStack gap={4} align={"center"} w={"full"}>
      <Avatar size={"xl"} name={name} src={previewSrc} flexShrink={0} />

      <VStack gap={1}>
        <input
          ref={inputRef}
          type={"file"}
          accept={"image/png,image/jpeg,image/webp"}
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            onChange(URL.createObjectURL(file));
            e.target.value = "";
          }}
        />

        <HStack gap={2} flexWrap={"wrap"}>
          <Button
            type={"button"}
            variant={"outline"}
            w={"fit"}
            onClick={() => inputRef.current?.click()}
          >
            {previewSrc
              ? t["hr.employee_form.avatar.change"]()
              : t["hr.employee_form.avatar.choose"]()}
          </Button>

          {previewSrc && (
            <Button
              type={"button"}
              variant={"ghost"}
              colorPalette={"red"}
              w={"fit"}
              onClick={() => onChange("")}
            >
              {t["hr.employee_form.avatar.remove"]()}
            </Button>
          )}
        </HStack>
      </VStack>
    </HStack>
  );
};
