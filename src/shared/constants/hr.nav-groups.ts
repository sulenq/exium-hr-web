// src/shared/constants/hr.nav-groups.ts

import type { HrNavKey } from "@/shared/types/hr-navs.type";
import type { NavGroup } from "@/shared/types/nav.type";

export const HR_NAV_GROUPS: NavGroup<HrNavKey>[] = [
  {
    items: [
      {
        key: "hr_dashboard",
        children: [
          { key: "hr_dashboard_hr" },
          { key: "hr_dashboard_executive" },
          { key: "hr_dashboard_operations" },
        ],
      },
    ],
  },

  {
    title: "Karyawan",
    items: [
      { key: "hr_employees" },
      {
        key: "hr_employee_changes",
        children: [
          { key: "hr_employee_transfers" },
          { key: "hr_employee_change_requests" },
        ],
      },
      { key: "hr_employee_documents" },
      { key: "hr_offboarding" },
    ],
  },

  {
    title: "Waktu & Kehadiran",
    items: [
      {
        key: "hr_attendance",
        children: [
          { key: "hr_attendance_logs" },
          { key: "hr_attendance_corrections" },
          { key: "hr_patrol" },
        ],
      },
      {
        key: "hr_schedules",
        children: [
          { key: "hr_schedule_roster" },
          { key: "hr_schedule_relievers" },
          { key: "hr_shift_swaps" },
        ],
      },
      {
        key: "hr_leave",
        children: [{ key: "hr_leave_requests" }, { key: "hr_leave_quotas" }],
      },
      { key: "hr_overtime" },
    ],
  },

  {
    title: "Penggajian",
    items: [
      {
        key: "hr_payroll",
        children: [{ key: "hr_payroll_runs" }, { key: "hr_payroll_history" }],
      },
      { key: "hr_thr_bonus" },
      {
        key: "hr_salary_config",
        children: [
          { key: "hr_salary_components" },
          { key: "hr_salary_structures" },
        ],
      },
      { key: "hr_deductions_loans" },
      { key: "hr_tax_bpjs" },
      { key: "hr_reimbursements" },
      { key: "hr_business_trips" },
    ],
  },

  {
    title: "Operasional & Sistem",
    items: [
      { key: "hr_announcements" },
      { key: "hr_data_transfer" },
      { key: "hr_assets" },
      { key: "hr_audit_logs" },
    ],
  },

  {
    title: "Laporan",
    items: [
      {
        key: "hr_reports",
        children: [
          { key: "hr_report_attendance" },
          { key: "hr_report_leave_overtime" },
          { key: "hr_report_payroll_tax" },
          { key: "hr_report_client_billing" },
        ],
      },
    ],
  },

  {
    title: "Pengembangan",
    items: [
      {
        key: "hr_training",
        children: [
          { key: "hr_training_internal" },
          { key: "hr_training_external" },
          { key: "hr_training_history" },
        ],
      },
      { key: "hr_performance" },
      {
        key: "hr_recruitment",
        children: [
          { key: "hr_recruitment_jobs" },
          { key: "hr_recruitment_candidates" },
        ],
      },
    ],
  },

  {
    title: "Master Data",
    items: [
      {
        key: "hr_master_organization",
        children: [
          { key: "hr_master_branches" },
          { key: "hr_master_client_sites" },
          { key: "hr_master_departments" },
          { key: "hr_master_positions" },
        ],
      },
      {
        key: "hr_master_employment_access",
        children: [
          { key: "hr_master_employment_statuses" },
          { key: "hr_master_educations" },
          { key: "hr_master_roles" },
          { key: "hr_master_approvals" },
        ],
      },
      {
        key: "hr_master_time_policies",
        children: [
          { key: "hr_master_shifts" },
          { key: "hr_master_non_shift_hours" },
          { key: "hr_master_holidays" },
          { key: "hr_master_leave_types" },
          { key: "hr_master_overtime_policies" },
        ],
      },
      {
        key: "hr_master_payroll_tax",
        children: [
          { key: "hr_master_ptkp" },
          { key: "hr_master_payroll_schedules" },
          { key: "hr_master_lookup_tables" },
          { key: "hr_master_bonus_rules" },
        ],
      },
    ],
  },
];
