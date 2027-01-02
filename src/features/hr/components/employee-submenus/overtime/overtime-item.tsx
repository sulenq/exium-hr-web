// src/features/hr/components/employee-submenus/overtime/overtime-item.tsx

import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { OvertimeStatus } from "@/features/hr/components/employee-submenus/overtime/overtime-status";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { OvertimeItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const OvertimeItem = (props: OvertimeItemProps) => {
  // Props
  const { employeeId, item, isSubmitting, onDecide } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={`${item.dateLabel} • ${item.hours} jam`}
      meta={`${item.splNumber} • ${item.timeRange} • ${item.estimatedPay}`}
      description={item.reason}
      right={<OvertimeStatus status={item.status} />}
      actions={
        item.status === "pending" && (
          <VerificationTrigger
            modalKey={`emp-ot-verify-${employeeId}-${item.id}`}
            title={"Verifikasi SPL Lembur"}
            approveLabel={"Setujui"}
            description={`${item.dateLabel} • ${item.hours} jam`}
            isSubmitting={isSubmitting}
            onConfirm={onDecide}
          />
        )
      }
    />
  );
};
