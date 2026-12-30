// src/shared/constants/ess.nav-groups.ts

import type { EssNavKey } from "@/shared/types/ess-navs.type";
import type { NavGroup } from "@/shared/types/nav.type";

/**
 * Core daily ESS navigation (4 flat items) rendered in mobile Snackbar & desktop rail.
 * Zero overlap with the service grid on `/ess/home`: less-frequent services (including
 * Slip Gaji) live under `/ess/home/*` so Beranda stays active when accessed from the grid.
 */
export const ESS_NAV_GROUPS: NavGroup<EssNavKey>[] = [
  {
    items: [
      { key: "ess_home" },
      { key: "ess_attendance" },
      { key: "ess_my_schedule" },
      { key: "ess_notifications" },
    ],
  },
];
