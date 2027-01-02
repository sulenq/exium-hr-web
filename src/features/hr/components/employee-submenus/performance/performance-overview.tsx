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
  SubmenuOverviewCard,
  SubmenuOverviewHeader,
  SubmenuOverviewMetrics,
} from "@/features/hr/components/employee-submenus/submenu-shared";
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
    <SubmenuOverviewCard>
      <VStack gap={3} w={"full"}>
        <SubmenuOverviewHeader label={"Ringkasan KPI Terbaru"} />

        <HStack gap={4} align={"center"} w={"full"}>
          <ProgressCircle.Root
            value={data.latestScore}
            size={"xl"}
            colorPalette={scoreColor}
            flexShrink={0}
          >
            <ProgressCircle.Circle
              css={{ "--size": "76px", "--thickness": "7px" }}
            >
              <ProgressCircle.Track stroke={"bg.muted"} />

              <ProgressCircle.Range strokeLinecap={"round"} />
            </ProgressCircle.Circle>

            <AbsoluteCenter>
              <ProgressCircle.ValueText
                fontSize={"lg"}
                fontWeight={"semibold"}
                fontVariantNumeric={"tabular-nums"}
              />
            </AbsoluteCenter>
          </ProgressCircle.Root>

          <VStack flex={1} minW={0} gap={1}>
            <P
              fontSize={"xl"}
              fontWeight={"semibold"}
              letterSpacing={"tight"}
              lineHeight={1.2}
            >
              {`Predikat ${data.latestGrade}`}
            </P>

            <P fontSize={"sm"} color={"fg.subtle"}>
              {"Skor kumulatif evaluasi kinerja terakhir"}
            </P>
          </VStack>
        </HStack>
      </VStack>

      <Separator />

      <SubmenuOverviewMetrics
        items={[
          { label: "Total Catatan", value: String(data.items.length) },
          {
            label: "SP Aktif",
            value: String(data.activeWarningCount),
            colorPalette: hasWarning ? "red" : undefined,
          },
        ]}
      />
    </SubmenuOverviewCard>
  );
};
