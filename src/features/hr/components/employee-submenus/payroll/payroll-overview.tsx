// src/features/hr/components/employee-submenus/payroll/payroll-overview.tsx

import { MaskedText } from "@/design-system/components/data-display/masked-text/masked-text";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { P } from "@/design-system/components/typography/p/p";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { PayrollOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const PayrollOverview = (props: PayrollOverviewProps) => {
  // Props
  const { data } = props;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={2} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader
          label={"Take Home Pay"}
          right={
            <P fontSize={"sm"} color={"fg.subtle"}>
              {data.periodLabel}
            </P>
          }
        />

        <MaskedText
          value={data.netAmount}
          maskLength={14}
          defaultVisible={false}
        />

        <P fontSize={"sm"} color={"fg.subtle"}>
          {`Tanggal bayar ${data.paidAtLabel}`}
        </P>
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewMetrics
        items={[
          { label: "Bruto", value: data.grossAmount },
          { label: "Potongan", value: data.deductionAmount },
        ]}
      />
    </EmployeeDetailSubmenuOverviewCard>
  );
};
