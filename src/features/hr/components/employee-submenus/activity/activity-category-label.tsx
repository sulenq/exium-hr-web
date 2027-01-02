// src/features/hr/components/employee-submenus/activity/activity-category-label.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { getActivityMeta } from "@/features/hr/components/employee-submenus/activity/activity.utils";
import type { ActivityCategoryLabelProps } from "@/features/hr/types/employee-submenu-items.type";

export const ActivityCategoryLabel = (props: ActivityCategoryLabelProps) => {
  // Props
  const { category } = props;

  // Derived Values
  const meta = getActivityMeta(category);

  return (
    <StatusLabel colorPalette={meta.color} variant={"icon"} icon={meta.icon}>
      {meta.label}
    </StatusLabel>
  );
};
