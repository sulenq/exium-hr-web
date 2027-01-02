// src/features/hr/components/dashboard/overview/overview-attendance-trend-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AreaChart } from "@/design-system/components/chart/area-chart/area-chart";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Heading } from "@/design-system/components/typography/heading/heading";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import type { OverviewAttendanceTrendCardProps } from "@/features/hr/types/hr-dashboard.type";
import { pickChartSeriesColors } from "@/shared/utils/style/chart-palette.utils";
import { ArrowRightIcon } from "@phosphor-icons/react";

export function OverviewAttendanceTrendCard(
  props: OverviewAttendanceTrendCardProps,
) {
  // Props
  const { data } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [attPrimary, attSecondary, attTertiary] = pickChartSeriesColors(
    themeColorPalette,
    3,
    ["orange", "teal"],
  );
  const attendanceSeries = [
    { name: "hadir", color: attPrimary, label: "Hadir" },
    { name: "terlambat", color: attSecondary, label: "Terlambat" },
    { name: "izin", color: attTertiary, label: "Izin / Cuti" },
  ];

  return (
    <VStack
      gridColumn={{ base: "auto", xl: "span 2" }}
      gap={4}
      p={4}
      rounded={radii.container}
      bg={"bg.body"}
      w={"full"}
    >
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>{"Tren Kehadiran 7 Hari Terakhir"}</Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Perbandingan hadir tepat waktu, terlambat, dan izin/cuti."}
          </InfoTip>
        </HStack>

        <NavLink to={"/hr/attendance/logs"} asChild={true}>
          <Button variant={"outline"}>
            {"Log Presensi"}

            <AppIcon icon={ArrowRightIcon} />
          </Button>
        </NavLink>
      </HStack>

      <AreaChart
        data={data}
        series={attendanceSeries}
        xAxisKey={"day"}
        height={"260px"}
        showLegend={true}
      />
    </VStack>
  );
}
