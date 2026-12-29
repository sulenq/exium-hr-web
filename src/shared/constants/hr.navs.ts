// src/shared/constants/hr.navs.ts

import type { NavItem } from "@/shared/types/nav.type";
import {
  ArrowsLeftRightIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  CalendarCheckIcon,
  CalendarDotsIcon,
  CalendarPlusIcon,
  ChartBarIcon,
  ChartPieIcon,
  ClockCountdownIcon,
  ClockIcon,
  CurrencyCircleDollarIcon,
  DatabaseIcon,
  FileTextIcon,
  FilesIcon,
  FingerprintIcon,
  FolderSimpleUserIcon,
  GiftIcon,
  GraduationCapIcon,
  IdentificationBadgeIcon,
  ListChecksIcon,
  PercentIcon,
  ReceiptIcon,
  ScalesIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  StackIcon,
  TableIcon,
  TargetIcon,
  UserPlusIcon,
  UsersFourIcon,
  UsersIcon,
  WalletIcon,
} from "@phosphor-icons/react";

export const HR_NAVS = {
  // Dashboard
  hr_dashboard: {
    icon: ChartPieIcon,
    title: "Dashboard",
    pathname: "/hr",
    permission: "hr.dashboard.view",
  },

  // Karyawan
  hr_employees: {
    icon: UsersIcon,
    title: "Direktori Karyawan",
    pathname: "/hr/employees",
    permission: "hr.employee.view",
  },
  hr_employee_changes: {
    icon: ArrowsLeftRightIcon,
    title: "Perubahan & Mutasi",
    pathname: "/hr/employees/changes",
    permission: "hr.employee.change.view",
  },
  hr_employee_transfers: {
    icon: FolderSimpleUserIcon,
    title: "Transfer & Mutasi",
    pathname: "/hr/employees/transfers",
    permission: "hr.employee.transfer.view",
  },
  hr_employee_change_requests: {
    icon: ListChecksIcon,
    title: "Permintaan Ubah Data",
    pathname: "/hr/employees/change-requests",
    permission: "hr.employee.change_request.view",
  },
  hr_employee_documents: {
    icon: FilesIcon,
    title: "Dokumen & Kontrak",
    pathname: "/hr/employees/documents",
    permission: "hr.employee.document.view",
  },

  // Waktu & Kehadiran
  hr_attendance: {
    icon: FingerprintIcon,
    title: "Presensi",
    pathname: "/hr/attendance",
    permission: "hr.attendance.view",
  },
  hr_attendance_logs: {
    icon: ClockIcon,
    title: "Log Presensi",
    pathname: "/hr/attendance/logs",
    permission: "hr.attendance.view",
  },
  hr_attendance_corrections: {
    icon: ClockCountdownIcon,
    title: "Koreksi / Anulir",
    pathname: "/hr/attendance/corrections",
    permission: "hr.attendance.correction.view",
  },
  hr_schedules: {
    icon: CalendarDotsIcon,
    title: "Jadwal & Shift",
    pathname: "/hr/schedules",
    permission: "hr.schedule.view",
  },
  hr_schedule_roster: {
    icon: CalendarBlankIcon,
    title: "Roster / Kalender",
    pathname: "/hr/schedules/roster",
    permission: "hr.schedule.view",
  },
  hr_shift_swaps: {
    icon: ArrowsLeftRightIcon,
    title: "Tukar Shift",
    pathname: "/hr/schedules/swaps",
    permission: "hr.schedule.swap.view",
  },
  hr_leave: {
    icon: CalendarCheckIcon,
    title: "Cuti & Izin",
    pathname: "/hr/leave",
    permission: "hr.leave.view",
  },
  hr_leave_requests: {
    icon: CalendarPlusIcon,
    title: "Pengajuan",
    pathname: "/hr/leave/requests",
    permission: "hr.leave.request.view",
  },
  hr_leave_quotas: {
    icon: StackIcon,
    title: "Kuota Cuti",
    pathname: "/hr/leave/quotas",
    permission: "hr.leave.quota.view",
  },
  hr_overtime: {
    icon: ClockCountdownIcon,
    title: "Lembur",
    pathname: "/hr/overtime",
    permission: "hr.overtime.view",
  },

  // Penggajian
  hr_payroll: {
    icon: CurrencyCircleDollarIcon,
    title: "Proses Payroll",
    pathname: "/hr/payroll",
    permission: "hr.payroll.view",
  },
  hr_payroll_runs: {
    icon: WalletIcon,
    title: "Run Payroll",
    pathname: "/hr/payroll/runs",
    permission: "hr.payroll.run",
  },
  hr_payroll_history: {
    icon: ReceiptIcon,
    title: "Riwayat & Slip",
    pathname: "/hr/payroll/history",
    permission: "hr.payroll.view",
  },
  hr_thr_bonus: {
    icon: GiftIcon,
    title: "THR & Bonus",
    pathname: "/hr/payroll/thr-bonus",
    permission: "hr.payroll.thr.view",
  },
  hr_salary_config: {
    icon: SlidersHorizontalIcon,
    title: "Komponen & Skema",
    pathname: "/hr/payroll/components",
    permission: "hr.payroll.config.view",
  },
  hr_salary_components: {
    icon: SlidersHorizontalIcon,
    title: "Komponen Gaji",
    pathname: "/hr/payroll/components",
    permission: "hr.payroll.config.view",
  },
  hr_salary_structures: {
    icon: StackIcon,
    title: "Struktur Gaji",
    pathname: "/hr/payroll/structures",
    permission: "hr.payroll.config.view",
  },
  hr_deductions_loans: {
    icon: ScalesIcon,
    title: "Pinjaman & Potongan",
    pathname: "/hr/payroll/deductions",
    permission: "hr.payroll.deduction.view",
  },

  // Laporan
  hr_reports: {
    icon: ChartBarIcon,
    title: "Laporan",
    pathname: "/hr/reports",
    permission: "hr.report.view",
  },
  hr_report_attendance: {
    icon: FingerprintIcon,
    title: "Laporan Kehadiran",
    pathname: "/hr/reports/attendance",
    permission: "hr.report.attendance.view",
  },
  hr_report_leave_overtime: {
    icon: CalendarCheckIcon,
    title: "Cuti & Lembur",
    pathname: "/hr/reports/leave-overtime",
    permission: "hr.report.leave.view",
  },
  hr_report_payroll_tax: {
    icon: FileTextIcon,
    title: "Penggajian & Pajak",
    pathname: "/hr/reports/payroll-tax",
    permission: "hr.report.payroll.view",
  },

  // Pengembangan (Optional Modules)
  hr_training: {
    icon: GraduationCapIcon,
    title: "Diklat",
    pathname: "/hr/training",
    permission: "hr.training.view",
  },
  hr_training_internal: {
    icon: GraduationCapIcon,
    title: "Program Internal",
    pathname: "/hr/training/internal",
    permission: "hr.training.view",
  },
  hr_training_external: {
    icon: BriefcaseIcon,
    title: "Program Eksternal",
    pathname: "/hr/training/external",
    permission: "hr.training.view",
  },
  hr_training_history: {
    icon: FileTextIcon,
    title: "Riwayat Diklat",
    pathname: "/hr/training/history",
    permission: "hr.training.view",
  },
  hr_performance: {
    icon: TargetIcon,
    title: "Kinerja / KPI",
    pathname: "/hr/performance",
    permission: "hr.performance.view",
  },
  hr_recruitment: {
    icon: UserPlusIcon,
    title: "Rekrutmen",
    pathname: "/hr/recruitment",
    permission: "hr.recruitment.view",
  },
  hr_recruitment_jobs: {
    icon: BriefcaseIcon,
    title: "Lowongan",
    pathname: "/hr/recruitment/jobs",
    permission: "hr.recruitment.view",
  },
  hr_recruitment_candidates: {
    icon: UsersFourIcon,
    title: "Kandidat",
    pathname: "/hr/recruitment/candidates",
    permission: "hr.recruitment.view",
  },

  // Master Data & Kebijakan HR
  hr_master_organization: {
    icon: BuildingsIcon,
    title: "Organisasi",
    pathname: "/hr/master/branches",
    permission: "hr.master.org.view",
  },
  hr_master_branches: {
    icon: BuildingsIcon,
    title: "Cabang & Lokasi",
    pathname: "/hr/master/branches",
    permission: "hr.master.org.view",
  },
  hr_master_departments: {
    icon: UsersFourIcon,
    title: "Divisi / Unit",
    pathname: "/hr/master/departments",
    permission: "hr.master.org.view",
  },
  hr_master_positions: {
    icon: IdentificationBadgeIcon,
    title: "Jabatan & Grade",
    pathname: "/hr/master/positions",
    permission: "hr.master.org.view",
  },
  hr_master_employment_access: {
    icon: ShieldCheckIcon,
    title: "Kepegawaian & Akses",
    pathname: "/hr/master/employment-statuses",
    permission: "hr.master.access.view",
  },
  hr_master_employment_statuses: {
    icon: DatabaseIcon,
    title: "Status Karyawan",
    pathname: "/hr/master/employment-statuses",
    permission: "hr.master.employee.view",
  },
  hr_master_educations: {
    icon: GraduationCapIcon,
    title: "Pendidikan",
    pathname: "/hr/master/educations",
    permission: "hr.master.employee.view",
  },
  hr_master_roles: {
    icon: ShieldCheckIcon,
    title: "Role & Hak Akses",
    pathname: "/hr/master/roles",
    permission: "hr.master.role.view",
  },
  hr_master_approvals: {
    icon: ListChecksIcon,
    title: "Alur Persetujuan",
    pathname: "/hr/master/approvals",
    permission: "hr.master.approval.view",
  },
  hr_master_time_policies: {
    icon: CalendarDotsIcon,
    title: "Kebijakan Waktu",
    pathname: "/hr/master/shifts",
    permission: "hr.master.time.view",
  },
  hr_master_shifts: {
    icon: ClockIcon,
    title: "Shift",
    pathname: "/hr/master/shifts",
    permission: "hr.master.time.view",
  },
  hr_master_non_shift_hours: {
    icon: ClockIcon,
    title: "Jam Kerja Non-Shift",
    pathname: "/hr/master/non-shift-hours",
    permission: "hr.master.time.view",
  },
  hr_master_holidays: {
    icon: CalendarBlankIcon,
    title: "Hari Libur",
    pathname: "/hr/master/holidays",
    permission: "hr.master.time.view",
  },
  hr_master_leave_types: {
    icon: CalendarCheckIcon,
    title: "Tipe Cuti",
    pathname: "/hr/master/leave-types",
    permission: "hr.master.time.view",
  },
  hr_master_overtime_policies: {
    icon: ClockCountdownIcon,
    title: "Kebijakan Lembur",
    pathname: "/hr/master/overtime-policies",
    permission: "hr.master.time.view",
  },
  hr_master_payroll_tax: {
    icon: PercentIcon,
    title: "Penggajian & Pajak",
    pathname: "/hr/master/ptkp",
    permission: "hr.master.payroll.view",
  },
  hr_master_ptkp: {
    icon: PercentIcon,
    title: "PTKP",
    pathname: "/hr/master/ptkp",
    permission: "hr.master.payroll.view",
  },
  hr_master_payroll_schedules: {
    icon: CalendarDotsIcon,
    title: "Jadwal Penggajian",
    pathname: "/hr/master/payroll-schedules",
    permission: "hr.master.payroll.view",
  },
  hr_master_lookup_tables: {
    icon: TableIcon,
    title: "Tabel Referensi",
    pathname: "/hr/master/lookup-tables",
    permission: "hr.master.lookup.view",
  },
} as const satisfies Record<string, NavItem>;

