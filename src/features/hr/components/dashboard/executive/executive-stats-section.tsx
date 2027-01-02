// src/features/hr/components/dashboard/executive/executive-stats-section.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeColorPalette } from "@/design-system/stores/theme-store";
import type { ExecutiveStatsSectionProps } from "@/features/hr/types/hr-dashboard.type";
import { StatCard } from "@/features/shared/components/stat-card";

export function ExecutiveStatsSection(props: ExecutiveStatsSectionProps) {
  // Props
  const { data } = props;

  // Stores
  const themeColorPalette = useThemeColorPalette();

  return (
    <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
      <StatCard.Root variant={"solid"} primary={true}>
        <StatCard.Header>
          <StatCard.Label>{"Total Biaya Payroll"}</StatCard.Label>

          <Badge
            variant={"subtle"}
            bg={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`}
            color={`${themeColorPalette}.contrast`}
          >
            {data.payrollMomPercent}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{data.totalPayrollLabel}</StatCard.Value>

          <StatCard.Helper>
            {`Bruto ${data.totalPayrollGrossLabel} • ${data.periodLabel}`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Sparkline
            data={data.payrollTrend}
            dataKey={"value"}
            color={`${themeColorPalette}.contrast`}
            width={"full"}
            height={"36px"}
          />
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Headcount Aktif"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {data.headcountYoyPercent}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(data.headcountTotal)}</StatCard.Value>

          <StatCard.Helper>
            {`${data.newHires90d} masuk • ${data.exits90d} keluar (90 hari)`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Sparkline
            data={data.headcountTrend}
            dataKey={"value"}
            color={`${themeColorPalette}.solid`}
            width={"full"}
            height={"36px"}
          />
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Turnover Rate (Q4)"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {"Sehat <3%"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{`${data.turnoverRate}%`}</StatCard.Value>

          <StatCard.Helper>{"Rata-rata industri sejenis 2,8%"}</StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={Math.min(100, Math.round((data.turnoverRate / 5) * 100))}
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
          <StatCard.Label>{"Rasio Karyawan Tetap"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {"Target 75%"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{`${data.permanentRatio}%`}</StatCard.Value>

          <StatCard.Helper>
            {`${data.permanentCount} PKWTT • ${data.nonPermanentCount} Kontrak/Magang`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={Math.min(100, Math.round(data.permanentRatio))}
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
