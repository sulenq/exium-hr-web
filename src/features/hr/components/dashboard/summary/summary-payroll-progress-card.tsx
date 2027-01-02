// src/features/hr/components/dashboard/summary/summary-payroll-progress-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { SummaryPayrollProgressCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
} from "@phosphor-icons/react";

export function SummaryPayrollProgressCard(
  props: SummaryPayrollProgressCardProps,
) {
  // Props
  const { summary } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"} h={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.summary.payroll_progress.title"]({
          period: summary.activePayrollPeriod,
        })}
        infoTip={t["hr.dashboard.summary.payroll_progress.info"]()}
        right={
          <Badge variant={"subtle"} colorPalette={themeColorPalette}>
            {summary.activePayrollStatus}
          </Badge>
        }
      />

      <VStack flex={1} gap={4} p={4} pt={0} w={"full"}>
        <VStack
          gap={3}
          p={4}
          rounded={radii.component}
          bg={"bg.subtle"}
          w={"full"}
        >
          <HStack justify={"space-between"} align={"center"}>
            <P fontWeight={"medium"}>
              {t["hr.dashboard.summary.payroll_progress.verified_summary"]({
                verified: summary.payrollVerifiedCount,
                total: summary.payrollTotalCount,
              })}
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
            {t["hr.dashboard.summary.payroll_progress.pending_components"]({
              count: summary.payrollPendingCount,
            })}
          </P>
        </VStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={2} w={"full"}>
          <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
            <P fontSize={"sm"} color={"fg.subtle"}>
              {t["hr.dashboard.summary.payroll_progress.estimate_net"]()}
            </P>

            <P fontVariantNumeric={"tabular-nums"}>
              {summary.payrollEstimateNetLabel}
            </P>
          </VStack>

          <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
            <P fontSize={"sm"} color={"fg.subtle"}>
              {t["hr.dashboard.summary.payroll_progress.payday_date"]()}
            </P>

            <P fontVariantNumeric={"tabular-nums"}>
              {summary.payrollPaydayLabel}
            </P>
          </VStack>

          <VStack gap={1} p={3} rounded={radii.component} bg={"bg.subtle"}>
            <P fontSize={"sm"} color={"fg.subtle"}>
              {t["hr.dashboard.summary.payroll_progress.not_final"]()}
            </P>

            <P fontVariantNumeric={"tabular-nums"}>
              {t["hr.dashboard.summary.payroll_progress.people_count"]({
                count: summary.payrollPendingCount,
              })}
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
              {t["hr.dashboard.summary.payroll_progress.action"]()}

              <AppIcon icon={ArrowRightIcon} />
            </Button>
          </NavLink>
        </HStack>
      </VStack>
    </VStack>
  );
}
