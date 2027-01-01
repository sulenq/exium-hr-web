// src/shared/libs/tanstack-query/query.keys.ts

import type GeoJSON from "geojson";

export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
    signinConfig: () => [...queryKeys.auth.all, "signin-config"] as const,
  },
  mitra: {
    home: {
      all: ["mitra", "home"] as const,
      dataAvailability: () =>
        [...queryKeys.mitra.home.all, "data-availability"] as const,
      dataSummary: (period?: string) =>
        [...queryKeys.mitra.home.all, "data-summary", period] as const,
      cartSummary: () => [...queryKeys.mitra.home.all, "cart-summary"] as const,
      financialFlow: (period?: string) =>
        [...queryKeys.mitra.home.all, "financial-flow", period] as const,
      data: (period?: string) =>
        [...queryKeys.mitra.home.all, "data", period] as const,
    },
    cart: {
      all: ["mitra", "cart"] as const,
      summary: () => [...queryKeys.mitra.cart.all, "summary"] as const,
      items: (params: { page: number; pageSize: number; search?: string }) =>
        [...queryKeys.mitra.cart.all, "items", params] as const,
    },
    myData: {
      all: ["mitra", "my-data"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.mitra.myData.all, "list", params] as const,
    },
    workspaces: {
      all: ["mitra", "workspaces"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.mitra.workspaces.all, "list", params] as const,
    },
    workspace: {
      all: ["mitra", "workspace"] as const,
      detail: (id?: string) =>
        [...queryKeys.mitra.workspace.all, "detail", id] as const,
    },
    dataRequest: {
      all: ["mitra", "data-request"] as const,
      catalog: (params?: Record<string, unknown>) =>
        [...queryKeys.mitra.dataRequest.all, "catalog", params] as const,
      policies: () => [...queryKeys.mitra.dataRequest.all, "policies"] as const,
      byAoi: (geometry: GeoJSON.Polygon) =>
        [...queryKeys.mitra.dataRequest.all, "by-aoi", geometry] as const,
      uploadedAoi: (fileName: string) =>
        [...queryKeys.mitra.dataRequest.all, "uploaded-aoi", fileName] as const,
      geometryById: (id: string) =>
        [...queryKeys.mitra.dataRequest.all, "geometry", id] as const,
      adminBoundary: (levelOrHierarchy: string, name?: string) =>
        [
          ...queryKeys.mitra.dataRequest.all,
          "admin-boundary",
          levelOrHierarchy,
          name,
        ] as const,
      kawasanCoverage: (aoiHash: string) =>
        [
          ...queryKeys.mitra.dataRequest.all,
          "kawasan-coverage",
          aoiHash,
        ] as const,
      bidangFeatures: (aoiHash: string) =>
        [
          ...queryKeys.mitra.dataRequest.all,
          "bidang-features",
          aoiHash,
        ] as const,
    },
    helpCenter: {
      all: ["mitra", "help-center"] as const,
      tickets: (params?: Record<string, unknown>) =>
        [...queryKeys.mitra.helpCenter.all, "tickets", params] as const,
      statistics: (scope?: string) =>
        [...queryKeys.mitra.helpCenter.all, "statistics", scope] as const,
      detail: (id: string | number) =>
        [...queryKeys.mitra.helpCenter.all, "detail", id] as const,
      transactions: () =>
        [...queryKeys.mitra.helpCenter.all, "transactions"] as const,
    },
    notification: {
      all: ["mitra", "notification"] as const,
      inbox: () => [...queryKeys.mitra.notification.all, "inbox"] as const,
      inboxList: (params?: Record<string, unknown>) =>
        [...queryKeys.mitra.notification.all, "inbox", "list", params] as const,
      inboxUnreadCount: () =>
        [...queryKeys.mitra.notification.all, "inbox", "unread-count"] as const,
    },
  },
  internal: {
    home: {
      all: ["internal", "home"] as const,
      spatialBasis: () =>
        [...queryKeys.internal.home.all, "spatial-basis"] as const,
      publishStatus: () =>
        [...queryKeys.internal.home.all, "publish-status"] as const,
      mitraRegistration: () =>
        [...queryKeys.internal.home.all, "mitra-registration"] as const,
      trends: (period?: string) =>
        [...queryKeys.internal.home.all, "trends", period] as const,
      leaderboardMitra: () =>
        [...queryKeys.internal.home.all, "leaderboard", "mitra"] as const,
      leaderboardLayers: () =>
        [...queryKeys.internal.home.all, "leaderboard", "layers"] as const,
      pricing: () => [...queryKeys.internal.home.all, "pricing"] as const,
      policies: () => [...queryKeys.internal.home.all, "policies"] as const,
    },
    userManagement: {
      all: ["internal", "user-management"] as const,
      data: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.userManagement.all, "data", params] as const,
      statistics: () =>
        [...queryKeys.internal.userManagement.all, "statistics"] as const,
      detail: (id: string | number) =>
        [...queryKeys.internal.userManagement.all, "detail", id] as const,
    },
    pricing: {
      all: ["internal", "pricing"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.pricing.all, "list", params] as const,
    },
    systemPolicies: {
      all: ["internal", "system-policies"] as const,
    },
    dataManagement: {
      all: ["internal", "data-management"] as const,
      layers: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.dataManagement.all, "layers", params] as const,
      workspaces: (geoserverId: string) =>
        [
          ...queryKeys.internal.dataManagement.all,
          "workspaces",
          geoserverId,
        ] as const,
      workspaceLayers: (geoserverId: string, workspaceName: string) =>
        [
          ...queryKeys.internal.dataManagement.all,
          "workspace-layers",
          geoserverId,
          workspaceName,
        ] as const,
    },
    masterGeoserver: {
      all: ["internal", "master-geoserver"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.masterGeoserver.all, "list", params] as const,
      detail: (id: string) =>
        [...queryKeys.internal.masterGeoserver.all, "detail", id] as const,
    },
    mitraRegistration: {
      all: ["internal", "mitra-registration"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.mitraRegistration.all, "list", params] as const,
      detail: (id: string | number) =>
        [...queryKeys.internal.mitraRegistration.all, "detail", id] as const,
    },
    mitraLayerSyncJobs: {
      all: ["internal", "mitra-layer-sync-jobs"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.internal.mitraLayerSyncJobs.all, "list", params] as const,
      detail: (id: string) =>
        [...queryKeys.internal.mitraLayerSyncJobs.all, "detail", id] as const,
      quickView: () =>
        [...queryKeys.internal.mitraLayerSyncJobs.all, "quick-view"] as const,
    },
  },
  userGuide: {
    all: ["user-guide"] as const,
    list: (params?: Record<string, unknown>) =>
      [...queryKeys.userGuide.all, "list", params] as const,
    detail: (id: string) => [...queryKeys.userGuide.all, "detail", id] as const,
  },
  hr: {
    all: ["hr"] as const,
    dashboard: {
      all: ["hr", "dashboard"] as const,
      summary: (date?: string) =>
        [...queryKeys.hr.dashboard.all, "summary", date] as const,
      executive: (period?: string) =>
        [...queryKeys.hr.dashboard.all, "executive", period] as const,
      operations: (date?: string) =>
        [...queryKeys.hr.dashboard.all, "operations", date] as const,
    },
    master: {
      all: ["hr", "master"] as const,
      list: (resource: string, params?: Record<string, unknown>) =>
        [...queryKeys.hr.master.all, resource, "list", params] as const,
      detail: (resource: string, id: string) =>
        [...queryKeys.hr.master.all, resource, "detail", id] as const,
      permissions: () => [...queryKeys.hr.master.all, "permissions"] as const,
      checkpoints: (siteId: string) =>
        [
          ...queryKeys.hr.master.all,
          "client-sites",
          siteId,
          "checkpoints",
        ] as const,
    },
    employees: {
      all: ["hr", "employees"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.employees.all, "list", params] as const,
      detail: (id: string) =>
        [...queryKeys.hr.employees.all, "detail", id] as const,
      section: (id: string, section: string) =>
        [
          ...queryKeys.hr.employees.all,
          "detail",
          id,
          "section",
          section,
        ] as const,
      changes: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.employees.all, "changes", params] as const,
      transfers: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.employees.all, "transfers", params] as const,
      documents: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.employees.all, "documents", params] as const,
      documentVersions: (documentId: string) =>
        [
          ...queryKeys.hr.employees.all,
          "documents",
          documentId,
          "versions",
        ] as const,
    },
    attendance: {
      all: ["hr", "attendance"] as const,
      summary: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.attendance.all, "summary", params] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.attendance.all, "list", params] as const,
      logs: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.attendance.all, "logs", params] as const,
      corrections: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.attendance.all, "corrections", params] as const,
      patrol: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.attendance.all, "patrol", params] as const,
      patrolDetail: (sessionId: string) =>
        [...queryKeys.hr.attendance.all, "patrol", sessionId] as const,
    },
    schedules: {
      all: ["hr", "schedules"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.schedules.all, "list", params] as const,
      roster: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.schedules.all, "roster", params] as const,
      employeeRoster: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.schedules.all, "employee-roster", params] as const,
      swaps: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.schedules.all, "swaps", params] as const,
    },
    leave: {
      all: ["hr", "leave"] as const,
      summary: () => [...queryKeys.hr.leave.all, "summary"] as const,
      requests: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.leave.all, "requests", params] as const,
      quotas: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.leave.all, "quotas", params] as const,
    },
    overtime: {
      all: ["hr", "overtime"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.overtime.all, "list", params] as const,
    },
    payroll: {
      all: ["hr", "payroll"] as const,
      variables: () => [...queryKeys.hr.payroll.all, "variables"] as const,
      components: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.payroll.all, "components", params] as const,
      structures: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.payroll.all, "structures", params] as const,
      deductions: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.payroll.all, "deductions", params] as const,
      installments: (id: string) =>
        [
          ...queryKeys.hr.payroll.all,
          "deductions",
          id,
          "installments",
        ] as const,
      summary: (period?: string) =>
        [...queryKeys.hr.payroll.all, "summary", period] as const,
      runs: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.payroll.all, "runs", params] as const,
      runDetail: (runId: string) =>
        [...queryKeys.hr.payroll.all, "runs", runId] as const,
      history: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.payroll.all, "history", params] as const,
    },
    announcements: {
      all: ["hr", "announcements"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.announcements.all, "list", params] as const,
    },
    dataTransfer: {
      all: ["hr", "data-transfer"] as const,
      entities: () => [...queryKeys.hr.dataTransfer.all, "entities"] as const,
      jobs: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.dataTransfer.all, "jobs", params] as const,
    },
    reports: {
      all: ["hr", "reports"] as const,
      attendance: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.reports.all, "attendance", params] as const,
    },
    auditLogs: {
      all: ["hr", "audit-logs"] as const,
      list: (params?: Record<string, unknown>) =>
        [...queryKeys.hr.auditLogs.all, "list", params] as const,
    },
  },
  ess: {
    all: ["ess"] as const,
    home: () => [...queryKeys.ess.all, "home"] as const,
    attendanceToday: () =>
      [...queryKeys.ess.all, "attendance", "today"] as const,
    attendanceHistory: (params?: Record<string, unknown>) =>
      [...queryKeys.ess.all, "attendance", "history", params] as const,
    schedules: (params?: Record<string, unknown>) =>
      [...queryKeys.ess.all, "schedules", params] as const,
    patrolToday: () => [...queryKeys.ess.all, "patrol", "today"] as const,
    documentsMandatory: () =>
      [...queryKeys.ess.all, "documents", "mandatory"] as const,
    documentHistory: (slotCode: string) =>
      [
        ...queryKeys.ess.all,
        "documents",
        "mandatory",
        slotCode,
        "history",
      ] as const,
    documentsPersonal: (params?: Record<string, unknown>) =>
      [...queryKeys.ess.all, "documents", "personal", params] as const,
    payslips: (year?: number) =>
      [...queryKeys.ess.all, "payslips", year] as const,
    payslipDetail: (id: string) =>
      [...queryKeys.ess.all, "payslips", id] as const,
    announcements: (params?: Record<string, unknown>) =>
      [...queryKeys.ess.all, "announcements", params] as const,
    announcementDetail: (id: string) =>
      [...queryKeys.ess.all, "announcements", id] as const,
    profile: () => [...queryKeys.ess.all, "profile"] as const,
  },
};
