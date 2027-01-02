// src/features/hr/components/employee-submenus/career/career-timeline-item.tsx

import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import type { CareerTimelineItemProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeCareerItem } from "@/features/hr/types/employee-submenus.type";
import {
  ArrowsLeftRightIcon,
  BriefcaseIcon,
  MedalIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";

function getCareerIcon(kind: EmployeeCareerItem["kind"]) {
  if (kind === "promotion") return TrendUpIcon;
  if (kind === "transfer") return ArrowsLeftRightIcon;
  if (kind === "permanent") return MedalIcon;
  return BriefcaseIcon;
}

function getCareerColor(kind: EmployeeCareerItem["kind"]) {
  if (kind === "promotion") return "green";
  if (kind === "transfer") return "teal";
  if (kind === "permanent") return "blue";
  return "neutral";
}

export const CareerTimelineItem = (props: CareerTimelineItemProps) => {
  // Props
  const { item } = props;

  // Derived Values
  const color = getCareerColor(item.kind);

  return (
    <Timeline.Item>
      <Timeline.Connector>
        <Timeline.Separator />

        <Timeline.Indicator bg={`${color}.subtle`} color={`${color}.fg`}>
          <AppIcon icon={getCareerIcon(item.kind)} />
        </Timeline.Indicator>
      </Timeline.Connector>

      <Timeline.Content pb={4}>
        <Timeline.Title>{item.title}</Timeline.Title>

        <Timeline.Description>
          {`${item.effectiveDate} • ${item.unitLabel}`}
        </Timeline.Description>

        <HStack gap={2} align={"center"} mt={1}>
          <P fontSize={"sm"} fontFamily={"mono"} color={"fg.muted"}>
            {item.skNumber}
          </P>

          <ClipboardButton
            value={item.skNumber}
            aria-label={`Salin nomor SK ${item.skNumber}`}
          />
        </HStack>
      </Timeline.Content>
    </Timeline.Item>
  );
};
