// src/features/hr/components/employee-submenus/performance/performance-overview.tsx

import { ProgressCircle } from "@/design-system/components/feedback/progress/progress";
import { AbsoluteCenter } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { P } from "@/design-system/components/typography/p/p";
import {
  EmployeeDetailSubmenuOverviewCard,
  EmployeeDetailSubmenuOverviewHeader,
  EmployeeDetailSubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { PerformanceOverviewProps } from "@/features/hr/types/employee-submenu-items.type";

export const PerformanceOverview = (props: PerformanceOverviewProps) => {
  // Props
  const { data } = props;

  // Derived Values
  const scoreColor =
    data.latestScore >= 85
      ? "green"
      : data.latestScore >= 70
        ? "blue"
        : "orange";
  const hasWarning = data.activeWarningCount > 0;

  return (
    <EmployeeDetailSubmenuOverviewCard>
      <VStack gap={3} w={"full"}>
        <EmployeeDetailSubmenuOverviewHeader label={"Ringkasan KPI Terbaru"} />

        <HStack gap={4} align={"center"} w={"full"}>
          <ProgressCircle.Root
            value={data.latestScore}
            size={"xl"}
            colorPalette={scoreColor}
            flexShrink={0}
          >
            <ProgressCircle.Circle
              css={{ "--size": "88px", "--thickness": "3px" }}
            >
              <ProgressCircle.Track stroke={"bg.muted"} />

              <ProgressCircle.Range strokeLinecap={"round"} />
            </ProgressCircle.Circle>

            <AbsoluteCenter>
              <ProgressCircle.ValueText
                fontSize={"2xl"}
                fontWeight={"normal"}
                fontVariantNumeric={"tabular-nums"}
              />
            </AbsoluteCenter>
          </ProgressCircle.Root>

          <VStack flex={1} minW={0} gap={1}>
            <P fontSize={"xl"} letterSpacing={"tight"} lineHeight={1.2}>
              {`Predikat ${data.latestGrade}`}
            </P>

            <P fontSize={"sm"} color={"fg.subtle"}>
              {"Skor kumulatif evaluasi kinerja terakhir"}
            </P>
          </VStack>
        </HStack>
      </VStack>

      <Separator />

      <EmployeeDetailSubmenuOverviewMetrics
        items={[
          { label: "Total Catatan", value: String(data.items.length) },
          {
            label: "SP Aktif",
            value: String(data.activeWarningCount),
            colorPalette: hasWarning ? "red" : undefined,
          },
        ]}
      />
    </EmployeeDetailSubmenuOverviewCard>
  );
};
