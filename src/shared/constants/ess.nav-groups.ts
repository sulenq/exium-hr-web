// src/shared/constants/ess.nav-groups.ts

import type { EssNavKey } from "@/shared/types/ess-navs.type";
import type { NavGroup } from "@/shared/types/nav.type";

export const ESS_NAV_GROUPS: NavGroup<EssNavKey>[] = [
  {
    items: [
      { key: "ess_home" },
      { key: "ess_attendance" },
      { key: "ess_patrol" },
      { key: "ess_my_schedule" },
      {
        key: "ess_requests",
        children: [
          { key: "ess_request_leave" },
          { key: "ess_request_overtime" },
          { key: "ess_request_shift_swap" },
          { key: "ess_reimbursements" },
          { key: "ess_business_trips" },
        ],
      },
      { key: "ess_payslips" },
      { key: "ess_tax_documents" },
      { key: "ess_documents" },
      { key: "ess_announcements" },
      { key: "ess_notifications" },
      { key: "ess_profile" },
    ],
  },
];
