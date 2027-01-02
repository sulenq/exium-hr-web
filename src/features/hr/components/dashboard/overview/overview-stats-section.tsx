// src/features/hr/components/dashboard/overview/overview-stats-section.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeColorPalette } from "@/design-system/stores/theme-store";
import type { OverviewStatsSectionProps } from "@/features/hr/types/hr-dashboard.type";
import { StatCard } from "@/features/shared/components/stat-card";

export function OverviewStatsSection(props: OverviewStatsSectionProps) {
  // Props
  const {
    summary,
    attendanceRate,
    pendingCount,
    processedCount,
    totalApprovalsToday,
    approvalProgress,
  } = props;

  // Stores
  const themeColorPalette = useThemeColorPalette();

  return (
    <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
      <StatCard.Root variant={"solid"} primary={true}>
        <StatCard.Header>
          <StatCard.Label>{"Karyawan Aktif"}</StatCard.Label>

          <Badge
            variant={"subtle"}
            bg={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`}
            color={`${themeColorPalette}.contrast`}
          >
            {"+3 MoM"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(summary.activeEmployees)}</StatCard.Value>

          <StatCard.Helper>
            {`Hadir ${summary.presentToday} • Telat ${summary.lateToday} • Alpha ${summary.absentToday}`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Sparkline
            data={summary.headcountTrend}
            dataKey={"value"}
            color={`${themeColorPalette}.contrast`}
            width={"full"}
            height={"36px"}
          />
        </StatCard.Footer>
      </StatCard.Root>

      <StatCard.Root>
        <StatCard.Header>
          <StatCard.Label>{"Tingkat Kehadiran"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {"Target 95%"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{`${attendanceRate}%`}</StatCard.Value>

          <StatCard.Helper>
            {`${summary.presentToday} dari ${summary.activeEmployees} karyawan hadir`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={Math.min(100, attendanceRate)}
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
          <StatCard.Label>{"Menunggu Persetujuan"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {pendingCount > 0 ? "Perlu Review" : "Tuntas"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(pendingCount)}</StatCard.Value>

          <StatCard.Helper>
            {`${processedCount} / ${totalApprovalsToday} selesai • SLA <24 jam`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={approvalProgress}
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
          <StatCard.Label>{"Kontrak Segera Habis"}</StatCard.Label>

          <Badge variant={"subtle"} colorPalette={"neutral"}>
            {"<30 Hari"}
          </Badge>
        </StatCard.Header>

        <StatCard.Body>
          <StatCard.Value>{String(summary.expiringContracts)}</StatCard.Value>

          <StatCard.Helper>
            {`Payroll ${summary.activePayrollPeriod}: ${summary.activePayrollStatus}`}
          </StatCard.Helper>
        </StatCard.Body>

        <StatCard.Footer>
          <Progress.Root
            value={Math.min(100, summary.payrollProgressPercent)}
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
