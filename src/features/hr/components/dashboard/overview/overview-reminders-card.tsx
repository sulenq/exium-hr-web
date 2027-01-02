// src/features/hr/components/dashboard/overview/overview-reminders-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import type { OverviewRemindersCardProps } from "@/features/hr/types/hr-dashboard.type";

export function OverviewRemindersCard(props: OverviewRemindersCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>{"Pengingat Kontrak & Dokumen"}</Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Prioritas tindak lanjut HR dalam 30 hari ke depan."}
          </InfoTip>
        </HStack>

        <NavLink to={"/hr/employees/documents"} asChild={true}>
          <Button variant={"outline"}>{"Dokumen"}</Button>
        </NavLink>
      </HStack>

      <VStack gap={2} w={"full"}>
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
