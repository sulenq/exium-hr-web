// src/features/hr/components/dashboard/summary/summary-reminders-card.tsx

import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import type { SummaryRemindersCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";

export function SummaryRemindersCard(props: SummaryRemindersCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.summary.reminders.title"]()}
        infoTip={t["hr.dashboard.summary.reminders.info"]()}
        actionLabel={t["hr.dashboard.summary.reminders.action"]()}
        actionTo={"/hr/employees/documents"}
      />

      <VStack gap={2} p={4} pt={0} w={"full"}>
        {items.map((rem) => (
          <HStack
            key={rem.id}
            justify={"space-between"}
            align={"center"}
            gap={3}
            p={3}
            rounded={radii.component}
            bg={"bg.subtle"}
            flexWrap={"wrap"}
          >
            <VStack flex={1} minW={"200px"} gap={1}>
              <HrEmployeeUserCell
                employeeId={rem.employeeId}
                name={rem.employeeName}
                subtitle={`${rem.label} • ${rem.detail}`}
              />
            </VStack>

            <Badge variant={"subtle"} colorPalette={"neutral"} flexShrink={0}>
              {rem.dueLabel}
            </Badge>
          </HStack>
        ))}
      </VStack>
    </VStack>
  );
}
