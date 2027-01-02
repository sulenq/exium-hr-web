// src/features/hr/components/employee-submenus/loans/loan-item.tsx

import { Button } from "@/design-system/components/button/button/button";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { LoanStatus } from "@/features/hr/components/employee-submenus/loans/loan-status";
import { SubmenuListItem } from "@/features/hr/components/employee-submenus/submenu-shared";
import type { LoanItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const LoanItem = (props: LoanItemProps) => {
  // Props
  const { loan, isSubmitting, onPayInstallment } = props;

  return (
    <SubmenuListItem
      title={loan.title}
      meta={`Pokok ${loan.principalLabel} • Cicilan ${loan.monthlyLabel}/bln`}
      right={<LoanStatus status={loan.status} />}
      actions={
        <VStack gap={2} w={"full"}>
          <SegmentedProgress
            value={loan.paidInstallments}
            max={loan.totalInstallments}
            colorPalette={loan.status === "paid" ? "green" : "orange"}
          />

          <HStack justify={"space-between"} align={"center"} gap={2}>
            <P fontSize={"sm"} color={"fg.subtle"}>
              {`${loan.paidInstallments} / ${loan.totalInstallments} bulan • Sisa ${loan.remainingLabel}`}
            </P>

            {loan.status === "active" && (
              <Button
                variant={"outline"}
                loading={isSubmitting}
                onClick={onPayInstallment}
              >
                {"Catat Cicilan"}
              </Button>
            )}
          </HStack>
        </VStack>
      }
    />
  );
};
