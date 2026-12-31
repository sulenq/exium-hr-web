// src/features/ess/types/ess-service.type.ts

import type { NavItemFlag } from "@/shared/types/nav.type";
import type { ComponentType } from "react";

export type EssServiceIconProps = {
  size?: number;
};

export type EssServiceItem = {
  id: string;
  icon: ComponentType<EssServiceIconProps>;
  title: string;
  subtitle: string;
  flag?: NavItemFlag;
  to:
    | "/ess/home/patrol"
    | "/ess/home/leave"
    | "/ess/home/overtime"
    | "/ess/home/shift-swap"
    | "/ess/home/reimbursements"
    | "/ess/home/cash-advance"
    | "/ess/home/business-trips"
    | "/ess/home/payslips"
    | "/ess/home/tax-documents"
    | "/ess/home/documents"
    | "/ess/home/announcements";
};
