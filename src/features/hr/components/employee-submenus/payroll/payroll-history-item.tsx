// src/features/hr/components/employee-submenus/payroll/payroll-history-item.tsx

import { PayrollStatus } from "@/features/hr/components/employee-submenus/payroll/payroll-status";
import { SubmenuListItem } from "@/features/hr/components/employee-submenus/submenu-shared";
import type { PayrollHistoryItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const PayrollHistoryItem = (props: PayrollHistoryItemProps) => {
  // Props
  const { item } = props;

  return (
    <SubmenuListItem
      title={item.periodLabel}
      meta={`Dibayar ${item.paidAtLabel} • ${item.netAmount}`}
      right={<PayrollStatus status={item.status} />}
    />
  );
};
