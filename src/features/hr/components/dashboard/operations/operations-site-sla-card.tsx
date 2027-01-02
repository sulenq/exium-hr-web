// src/features/hr/components/dashboard/operations/operations-site-sla-card.tsx

import { Progress } from "@/design-system/components/feedback/progress/progress";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import type { OperationsSiteSlaCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";

export function OperationsSiteSlaCard(props: OperationsSiteSlaCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.operations.site_sla.title"]()}
        infoTip={t["hr.dashboard.operations.site_sla.info"]()}
        actionLabel={t["hr.dashboard.operations.site_sla.action"]()}
        actionTo={"/hr/schedules/relievers"}
      />

      <VStack gap={2} p={4} pt={0} w={"full"}>
        {items.map((site) => {
          const pct =
            site.totalSlots > 0
              ? Math.round((site.filledSlots / site.totalSlots) * 100)
              : 0;
          return (
            <VStack
              key={site.id}
              gap={2}
              p={3}
              rounded={radii.component}
              bg={"bg.subtle"}
              w={"full"}
            >
              <HStack justify={"space-between"} align={"center"} gap={2}>
                <VStack flex={1} minW={0} gap={1}>
                  <P lineClamp={1}>{site.name}</P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {`${site.branch} • ${site.filledSlots} / ${site.totalSlots} personel`}
                  </P>
                </VStack>

                <Badge
                  variant={"subtle"}
                  colorPalette={"neutral"}
                  flexShrink={0}
                >
                  {site.slaLabel}
                </Badge>
              </HStack>

              <Progress.Root
                value={pct}
                colorPalette={themeColorPalette}
                w={"full"}
              >
                <Progress.Track>
                  <Progress.Range />
                </Progress.Track>
              </Progress.Root>
            </VStack>
          );
        })}
      </VStack>
    </VStack>
  );
}
