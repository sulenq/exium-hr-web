// src/features/hr/components/employee-submenus/leave/leave-item.tsx

import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { LeaveStatus } from "@/features/hr/components/employee-submenus/leave/leave-status";
import { SubmenuListItem } from "@/features/hr/components/employee-submenus/submenu-shared";
import type { LeaveItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const LeaveItem = (props: LeaveItemProps) => {
  // Props
  const { employeeId, request, isSubmitting, onDecide } = props;

  return (
    <SubmenuListItem
      title={`${request.type} • ${request.days} hari`}
      meta={`${request.dateRange} • ${request.reason}`}
      right={<LeaveStatus status={request.status} />}
      actions={
        request.status === "pending" && (
          <VerificationTrigger
            modalKey={`emp-leave-verify-${employeeId}-${request.id}`}
            title={"Verifikasi Pengajuan Cuti"}
            approveLabel={"Setujui"}
            description={`${request.type} • ${request.dateRange} (${request.days} hari)`}
            isSubmitting={isSubmitting}
            onConfirm={onDecide}
          />
        )
      }
    />
  );
};
