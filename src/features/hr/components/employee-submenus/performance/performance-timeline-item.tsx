// src/features/hr/components/employee-submenus/performance/performance-timeline-item.tsx

import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { getPerformanceMeta } from "@/features/hr/components/employee-submenus/performance/performance.utils";
import type { PerformanceTimelineItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const PerformanceTimelineItem = (
  props: PerformanceTimelineItemProps,
) => {
  // Props
  const { item } = props;

  // Derived Values
  const meta = getPerformanceMeta(item.kind);

  return (
    <Timeline.Item>
      <Timeline.Connector>
        <Timeline.Separator />

        <Timeline.Indicator
          bg={`${meta.colorPalette}.subtle`}
          color={`${meta.colorPalette}.fg`}
        >
          <AppIcon icon={meta.icon} />
        </Timeline.Indicator>
      </Timeline.Connector>

      <Timeline.Content pb={4}>
        <HStack
          justify={"space-between"}
          align={"center"}
          gap={2}
          flexWrap={"wrap"}
        >
          <Timeline.Title>{item.period}</Timeline.Title>

          <P
            fontSize={"sm"}
            fontWeight={"semibold"}
            fontVariantNumeric={"tabular-nums"}
          >
            {`${item.score} (${item.grade})`}
          </P>
        </HStack>

        <Timeline.Description>
          {`${meta.label} • ${item.evaluator}`}
        </Timeline.Description>

        <P fontSize={"sm"} color={"fg.muted"} mt={1}>
          {item.note}
        </P>
      </Timeline.Content>
    </Timeline.Item>
  );
};
