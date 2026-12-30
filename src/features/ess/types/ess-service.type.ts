// src/features/ess/types/ess-service.type.ts

import type { ComponentType } from "react";

export type EssServiceIconProps = {
  size?: number;
};

export type EssServiceItem = {
  id: string;
  icon: ComponentType<EssServiceIconProps>;
  title: string;
  subtitle: string;
  to:
    | "/ess/attendance"
    | "/ess/patrol"
    | "/ess/schedules"
    | "/ess/requests/leave"
    | "/ess/requests/overtime"
    | "/ess/requests/shift-swap"
    | "/ess/reimbursements"
    | "/ess/business-trips"
    | "/ess/payslips"
    | "/ess/tax-documents"
    | "/ess/documents"
    | "/ess/announcements"
    | "/ess/profile";
};

