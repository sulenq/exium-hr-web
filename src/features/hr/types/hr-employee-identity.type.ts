// src/features/hr/types/hr-employee-identity.type.ts

import type { AvatarProps } from "@/design-system/components/media/avatar/avatar.type";
import type { ReactNode } from "react";

export type HrEmployeeIdentityProps = {
  name: string;
  subtitle?: string;
  colorPalette?: string;
  size?: AvatarProps["size"];
  badge?: ReactNode;
  endContent?: ReactNode;
};
