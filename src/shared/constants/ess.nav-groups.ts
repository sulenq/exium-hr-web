// src/shared/constants/ess.nav-groups.ts

import type { EssNavKey } from "@/shared/types/ess-navs.type";
import type { NavGroup } from "@/shared/types/nav.type";

/**
 * Core ESS navigation (6 items) tailored for mobile Snackbar & clean desktop rail.
 * Additional services (Patroli, Dokumen, BPJS & Pajak, Pengumuman, dll) live in the
 * colored service grid on `/ess` (Beranda) and remain searchable via FocusSearch.
 */
export const ESS_NAV_GROUPS: NavGroup<EssNavKey>[] = [
  {
    items: [
      { key: "ess_home" },
      { key: "ess_attendance" },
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
      { key: "ess_notifications" },
    ],
  },
];
