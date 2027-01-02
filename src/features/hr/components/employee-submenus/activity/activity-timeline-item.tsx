// src/features/hr/components/employee-submenus/activity/activity-timeline-item.tsx

import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { P } from "@/design-system/components/typography/p/p";
import { getActivityMeta } from "@/features/hr/components/employee-submenus/activity/activity.utils";
import type { ActivityTimelineItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const ActivityTimelineItem = (props: ActivityTimelineItemProps) => {
  // Props
  const { item } = props;

  // Derived Values
  const meta = getActivityMeta(item.category);

  return (
    <Timeline.Item>
      <Timeline.Connector>
        <Timeline.Separator />

        <Timeline.Indicator
          bg={`${meta.color}.subtle`}
          color={`${meta.color}.fg`}
        >
          <AppIcon icon={meta.icon} />
        </Timeline.Indicator>
      </Timeline.Connector>

      <Timeline.Content pb={4}>
        <Timeline.Title>{item.title}</Timeline.Title>

        <Timeline.Description>{item.description}</Timeline.Description>

        <P fontSize={"sm"} color={"fg.subtle"} mt={1}>
          {`${item.actor} • ${item.timestampLabel}`}
        </P>
      </Timeline.Content>
    </Timeline.Item>
  );
};
