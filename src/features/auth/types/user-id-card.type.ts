// src/features/auth/types/user-id-card.type.ts

import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import type { User } from "@/shared/types/common-response.type";
import type { ReactNode } from "react";

export type UserIdCardProps = StackProps & {
  maskingTop?: string | number;
  withSignoutButton?: boolean;
  user?: User | null;
  userAvatarSrc?: string;
  subtitle?: string;
  badge?: ReactNode;
  onEnter?: () => void;
};
