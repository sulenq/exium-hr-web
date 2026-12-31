// src/features/hr/types/hr-dashboard.type.ts

export type HrDashboardSummary = {
  activeEmployees: number;
  presentToday: number;
  lateToday: number;
  pendingApprovals: number;
  expiringContracts: number;
  patrolCompletedToday: number;
  patrolTotalToday: number;
  activePayrollPeriod: string;
  activePayrollStatus: string;
};

