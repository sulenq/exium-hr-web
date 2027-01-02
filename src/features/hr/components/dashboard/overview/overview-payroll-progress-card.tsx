// src/features/hr/components/dashboard/overview/overview-payroll-progress-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import type { OverviewPayrollProgressCardProps } from "@/features/hr/types/hr-dashboard.type";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
} from "@phosphor-icons/react";

export function OverviewPayrollProgressCard(
  props: OverviewPayrollProgressCardProps,
) {
  // Props
  const { summary } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack
      gap={4}
      p={4}
      rounded={radii.container}
      bg={"bg.body"}
      w={"full"}
      h={"full"}
    >
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>
            {`Payroll Aktif • ${summary.activePayrollPeriod}`}
          </Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Progres verifikasi komponen gaji sebelum finalisasi."}
          </InfoTip>
        </HStack>

        <Badge variant={"subtle"} colorPalette={themeColorPalette}>
          {summary.activePayrollStatus}
        </Badge>
      </HStack>

      <VStack
        gap={3}
        p={4}
        rounded={radii.component}
        bg={"bg.subtle"}
        w={"full"}
      >
        <HStack justify={"space-between"} align={"center"}>
          <P fontWeight={"medium"}>
            {`${summary.payrollVerifiedCount} / ${summary.payrollTotalCount} karyawan terverifikasi`}
          </P>

          <P fontVariantNumeric={"tabular-nums"}>
            {`${summary.payrollProgressPercent}%`}
          </P>
        </HStack>

        <Progress.Root
          value={summary.payrollProgressPercent}
          colorPalette={themeColorPalette}
          w={"full"}
        >
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {`${summary.payrollPendingCount} komponen lembur & potongan menunggu cek`}
        </P>
      </VStack>

      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={2} w={"full"}>
        <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
          <P fontSize={"sm"} color={"fg.subtle"}>
            {"Estimasi Net"}
          </P>

          <P fontVariantNumeric={"tabular-nums"}>
            {summary.payrollEstimateNetLabel}
          </P>
        </VStack>

        <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
          <P fontSize={"sm"} color={"fg.subtle"}>
            {"Tanggal Payday"}
          </P>

          <P fontVariantNumeric={"tabular-nums"}>
            {summary.payrollPaydayLabel}
          </P>
        </VStack>

        <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
          <P fontSize={"sm"} color={"fg.subtle"}>
            {"Belum Final"}
          </P>

          <P fontVariantNumeric={"tabular-nums"}>
            {`${summary.payrollPendingCount} orang`}
          </P>
        </VStack>
      </SimpleGrid>

      <VStack gap={2} w={"full"}>
        {summary.payrollSteps.map((step) => (
          <HStack
            key={step.id}
            justify={"space-between"}
            align={"center"}
            gap={3}
            py={1}
          >
            <HStack align={"center"} gap={2} minW={0}>
              <AppIcon
                icon={
                  step.status === "done"
                    ? CheckCircleIcon
                    : step.status === "in_progress"
                      ? ClockIcon
                      : CircleIcon
                }
                size={"sm"}
                weight={step.status === "done" ? "fill" : "regular"}
                color={
                  step.status === "done"
                    ? `${themeColorPalette}.fg`
                    : step.status === "in_progress"
                      ? "fg.muted"
                      : "fg.subtle"
                }
              />

              <P
                fontSize={"sm"}
                color={step.status === "pending" ? "fg.subtle" : undefined}
                lineClamp={1}
              >
                {step.label}
              </P>
            </HStack>

            <P
              fontSize={"sm"}
              color={"fg.subtle"}
              fontVariantNumeric={"tabular-nums"}
              flexShrink={0}
            >
              {step.progressLabel}
            </P>
          </HStack>
        ))}
      </VStack>

      <HStack
        justify={"space-between"}
        align={"center"}
        gap={2}
        mt={"auto"}
        pt={1}
        w={"full"}
      >
        <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
          {summary.payrollCutoffLabel}
        </P>

        <NavLink to={"/hr/payroll/runs"} asChild={true}>
          <Button primary={true} flexShrink={0}>
            {"Buka Payroll"}

            <AppIcon icon={ArrowRightIcon} />
          </Button>
        </NavLink>
      </HStack>
    </VStack>
  );
}
