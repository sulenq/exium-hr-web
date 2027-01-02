// src/features/hr/components/dashboard/operations/operations-site-sla-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import type { OperationsSiteSlaCardProps } from "@/features/hr/types/hr-dashboard.type";
import { ArrowRightIcon } from "@phosphor-icons/react";

export function OperationsSiteSlaCard(props: OperationsSiteSlaCardProps) {
  // Props
  const { items } = props;

  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>{"Status SLA Client Site"}</Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Rasio pemenuhan personel per lokasi operasional."}
          </InfoTip>
        </HStack>

        <NavLink to={"/hr/schedules/relievers"} asChild={true}>
          <Button variant={"outline"}>
            {"Atur Reliever"}

            <AppIcon icon={ArrowRightIcon} />
          </Button>
        </NavLink>
      </HStack>

      <VStack gap={2} w={"full"}>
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
