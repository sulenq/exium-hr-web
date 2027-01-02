// src/features/hr/components/employee-submenus/reimbursements/reimbursement-item.tsx

import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { P } from "@/design-system/components/typography/p/p";
import { ReimbursementStatus } from "@/features/hr/components/employee-submenus/reimbursements/reimbursement-status";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { ReimbursementItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const ReimbursementItem = (props: ReimbursementItemProps) => {
  // Props
  const { employeeId, item, isSubmitting, onDecide } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={item.title}
      meta={`${item.category} • ${item.dateLabel}`}
      description={
        <P fontVariantNumeric={"tabular-nums"}>{item.amountLabel}</P>
      }
      right={<ReimbursementStatus status={item.status} />}
      actions={
        item.status === "pending" && (
          <VerificationTrigger
            modalKey={`emp-reimb-verify-${employeeId}-${item.id}`}
            title={"Verifikasi Klaim / SPPD"}
            approveLabel={"Setujui"}
            description={`${item.title} • ${item.amountLabel}`}
            isSubmitting={isSubmitting}
            onConfirm={onDecide}
          />
        )
      }
    />
  );
};
