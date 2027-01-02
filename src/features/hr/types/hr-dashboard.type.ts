// src/features/hr/types/hr-dashboard.type.ts

import type {
  ChartDataRow,
  PieChartSegment,
} from "@/design-system/components/chart/chart.type";
import type { BarListData } from "@chakra-ui/charts";
import type { ReactNode } from "react";

export type HrDashboardApprovalItem = {
  id: string;
  employeeId: string;
  employeeName: string;
  category: "Cuti" | "Lembur" | "Koreksi" | "Mutasi" | "Klaim";
  colorPalette: string;
  title: string;
  meta: string;
  submittedAt: string;
};

export type HrDashboardReminderItem = {
  id: string;
  employeeId: string;
  employeeName: string;
  kind: "contract" | "document" | "probation";
  label: string;
  detail: string;
  dueLabel: string;
  colorPalette: string;
};

export type HrDashboardPayrollStep = {
  id: string;
  label: string;
  progressLabel: string;
  status: "done" | "in_progress" | "pending";
};

export type HrDashboardSummary = {
  activeEmployees: number;
  presentToday: number;
  lateToday: number;
  absentToday: number;
  pendingApprovals: number;
  approvalsProcessedToday: number;
  expiringContracts: number;
  patrolCompletedToday: number;
  patrolTotalToday: number;
  activePayrollPeriod: string;
  activePayrollStatus: string;
  payrollProgressPercent: number;
  payrollVerifiedCount: number;
  payrollTotalCount: number;
  payrollEstimateNetLabel: string;
  payrollPaydayLabel: string;
  payrollCutoffLabel: string;
  payrollPendingCount: number;
  payrollSteps: HrDashboardPayrollStep[];
  headcountTrend: ChartDataRow[];
  attendanceTrend: ChartDataRow[];
  employmentComposition: PieChartSegment[];
  departmentDistribution: BarListData[];
  pendingApprovalItems: HrDashboardApprovalItem[];
  reminders: HrDashboardReminderItem[];
};

export type HrExecutiveInsight = {
  id: string;
  severity: "info" | "warning" | "success";
  title: string;
  description: string;
  metricLabel: string;
};

export type HrExecutiveDashboardData = {
  periodLabel: string;
  totalPayrollLabel: string;
  totalPayrollGrossLabel: string;
  payrollMomPercent: string;
  payrollTrend: ChartDataRow[];
  headcountTotal: number;
  headcountYoyPercent: string;
  newHires90d: number;
  exits90d: number;
  headcountTrend: ChartDataRow[];
  turnoverRate: number;
  permanentRatio: number;
  permanentCount: number;
  nonPermanentCount: number;
  payrollSixMonths: ChartDataRow[];
  headcountVsTurnover: ChartDataRow[];
  costBreakdown: PieChartSegment[];
  branchPayrollCost: BarListData[];
  branchAttendanceVsOvertime: ChartDataRow[];
  insights: HrExecutiveInsight[];
};

export type HrSiteStatusItem = {
  id: string;
  name: string;
  branch: string;
  filledSlots: number;
  totalSlots: number;
  slaStatus: "optimal" | "warning" | "critical";
  slaLabel: string;
  colorPalette: string;
};

export type HrPatrolFeedItem = {
  id: string;
  siteName: string;
  officerName: string;
  checkpoint: string;
  timeLabel: string;
  status: "done" | "pending" | "incident";
  statusLabel: string;
  colorPalette: string;
};

export type HrOperationsDashboardData = {
  activeSites: number;
  onlineSitesPercent: number;
  sitesOnSla: number;
  sitesNeedAttention: number;
  siteTrend: ChartDataRow[];
  filledShiftSlots: number;
  totalShiftSlots: number;
  patrolCompleted: number;
  patrolTotal: number;
  relieversTotal: number;
  relieversAssigned: number;
  siteAttendanceBars: ChartDataRow[];
  patrolComplianceTrend: ChartDataRow[];
  siteStatuses: HrSiteStatusItem[];
  patrolFeed: HrPatrolFeedItem[];
};

export type DashboardCardHeaderProps = {
  title: string;
  infoTip?: string;
  actionLabel?: string;
  actionTo?: string;
  right?: ReactNode;
};

export type SummaryStatsSectionProps = {
  summary: HrDashboardSummary;
  attendanceRate: number;
  pendingCount: number;
  processedCount: number;
  totalApprovalsToday: number;
  approvalProgress: number;
};

export type SummaryAttendanceTrendCardProps = {
  data: ChartDataRow[];
};

export type SummaryEmploymentCompositionCardProps = {
  data: PieChartSegment[];
  activeEmployees: number;
};

export type SummaryApprovalQueueCardProps = {
  items: HrDashboardApprovalItem[];
  onResolve: (id: string) => void;
};

export type SummaryRemindersCardProps = {
  items: HrDashboardReminderItem[];
};

export type SummaryPayrollProgressCardProps = {
  summary: HrDashboardSummary;
};

export type SummaryDepartmentDistributionCardProps = {
  data: BarListData[];
};

export type ExecutiveStatsSectionProps = {
  data: HrExecutiveDashboardData;
};

export type ExecutivePayrollHistoryCardProps = {
  data: ChartDataRow[];
};

export type ExecutiveHeadcountTurnoverCardProps = {
  data: ChartDataRow[];
};

export type ExecutiveCostBreakdownCardProps = {
  data: PieChartSegment[];
  periodLabel: string;
};

export type ExecutiveBranchPayrollCardProps = {
  data: BarListData[];
};

export type ExecutiveBranchHealthCardProps = {
  data: ChartDataRow[];
};

export type ExecutiveInsightsCardProps = {
  items: HrExecutiveInsight[];
};

export type OperationsStatsSectionProps = {
  data: HrOperationsDashboardData;
};

export type OperationsSiteAttendanceCardProps = {
  data: ChartDataRow[];
};

export type OperationsPatrolComplianceCardProps = {
  data: ChartDataRow[];
};

export type OperationsSiteSlaCardProps = {
  items: HrSiteStatusItem[];
};

export type OperationsPatrolFeedCardProps = {
  items: HrPatrolFeedItem[];
};
