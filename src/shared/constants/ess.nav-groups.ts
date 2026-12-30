// src/shared/constants/ess.nav-groups.ts

import type { EssNavKey } from "@/shared/types/ess-navs.type";
import type { NavGroup } from "@/shared/types/nav.type";

/**
 * Core ESS navigation (5 flat items) rendered in mobile Snackbar & desktop rail.
 * Zero overlap with the service grid on `/ess/home`: every other ESS service lives
 * under `/ess/home/*` so Beranda stays active when accessed from the grid.
 */
export const ESS_NAV_GROUPS: NavGroup<EssNavKey>[] = [
  {
    items: [
      { key: "ess_home" },
      { key: "ess_attendance" },
      { key: "ess_my_schedule" },
      { key: "ess_payslips" },
      { key: "ess_notifications" },
    ],
  },
];
