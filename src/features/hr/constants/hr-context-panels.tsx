// src/features/hr/constants/hr-context-panels.tsx

import type {
  ContextPanelRegistry,
  ContextPanelRestoreEntry,
} from "@/design-system/components/overlay/context-panel/context-panel.type";
import {
  HrEmployeeDetailPanelView,
  HrEmployeeDetailSubmenuPanelView,
} from "@/features/hr/components/hr.employee-detail.panel-views";

export const HR_CONTEXT_PANELS: ContextPanelRegistry = {
  employee: ({ segments, push }) => {
    const employeeId = segments[0];
    const sectionKey = segments[1];
    if (!employeeId) return [];

    const entries: ContextPanelRestoreEntry[] = [
      {
        key: employeeId,
        content: (
          <HrEmployeeDetailPanelView
            employeeId={employeeId}
            onSelectMenu={push}
          />
        ),
        options: { maxW: "440px" },
      },
    ];

    if (sectionKey) {
      entries.push({
        key: `${employeeId}.${sectionKey}`,
        content: (
          <HrEmployeeDetailSubmenuPanelView
            employeeId={employeeId}
            sectionKey={sectionKey}
          />
        ),
        options: { maxW: "440px" },
      });
    }

    return entries;
  },
};
