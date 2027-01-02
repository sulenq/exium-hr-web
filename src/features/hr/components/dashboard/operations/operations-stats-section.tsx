// src/features/hr/components/dashboard/operations/operations-stats-section.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeColorPalette } from "@/design-system/stores/theme-store";
import type { OperationsStatsSectionProps } from "@/features/hr/types/hr-dashboard.type";
import { StatCard } from "@/features/shared/components/stat-card";

export function OperationsStatsSection(props: OperationsStatsSectionProps) {
  // Props
  const { data } = props;

  // Stores
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const coverageRate =
    data.totalShiftSlots > 0
      ? Math.round((data.filledShiftSlots / data.totalShiftSlots) * 1000) / 10
      : 0;
  const openSlots = data.totalShiftSlots - data.filledShiftSlots;
  const patrolRate =
    data.patrolTotal > 0
      ? Math.round((data.patrolCompleted / data.patrolTotal) * 100)
      : 0;
  const relieverPct =
    data.relieversTotal > 0
      ? Math.round((data.relieversAssigned / data.relieversTotal) * 100)
      : 0;

  return (
    <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
      <StatCard.Root variant={"solid"} primary={true}>
        <StatCard.Header>
          <StatCard.Label>{"Site Client Aktif"}</StatCard.Label>

          <Badge
            variant={"subtle"}
            bg={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`}
            color={`${themeColorPalette}.contrast`}
          >
            {`${data.onlineSitesPercent}% Online`}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(data.activeSites)}</StatCard.Value>

          <StatCard.Helper>
            {`${data.sitesOnSla} sesuai SLA • ${data.sitesNeedAttention} perlu cek`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Sparkline
            data={data.siteTrend}
            dataKey={"value"}
            color={`${themeColorPalette}.contrast`}
            width={"full"}
            height={"36px"}
          />
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Coverage Shift Hari Ini"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {openSlots > 0 ? `${openSlots} Pos Kosong` : "Penuh"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{`${coverageRate}%`}</StatCard.Value>

          <StatCard.Helper>
            {`${data.filledShiftSlots} / ${data.totalShiftSlots} slot shift terisi`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={Math.min(100, coverageRate)}
            colorPalette={themeColorPalette}
            w={"full"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Progres Patroli"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {`${data.patrolCompleted} / ${data.patrolTotal} Titik`}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{`${patrolRate}%`}</StatCard.Value>

          <StatCard.Helper>
            {`${data.patrolTotal - data.patrolCompleted} checkpoint tersisa hari ini`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={patrolRate}
            colorPalette={themeColorPalette}
            w={"full"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Reliever Siaga"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {`${data.relieversAssigned} Ditugaskan`}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(data.relieversTotal)}</StatCard.Value>

          <StatCard.Helper>
            {`${data.relieversTotal - data.relieversAssigned} personel siap mobilisasi`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={relieverPct}
            colorPalette={themeColorPalette}
            w={"full"}
          >
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </StatCard.Footer>
      </StatCard.Root>
    </SimpleGrid>
  );
}
