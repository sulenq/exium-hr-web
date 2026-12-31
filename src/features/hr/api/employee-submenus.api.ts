// src/features/hr/api/employee-submenus.api.ts

import { EMPLOYEES_ENDPOINT } from "@/features/hr/api/employees.api";
import type {
  EmployeeActivityItem,
  EmployeeAssetItem,
  EmployeeCareerItem,
  EmployeeDocumentItem,
  EmployeeEducationItem,
  EmployeeFamilyMember,
  EmployeeLeaveItem,
  EmployeeLicenseItem,
  EmployeeLoanItem,
  EmployeeOvertimeItem,
  EmployeePerformanceItem,
  EmployeeReimbursementItem,
  EmployeeSubmenuBundle,
} from "@/features/hr/types/employee-submenus.type";
import { DUMMY_EMPLOYEE_SUBMENU_BUNDLE } from "@/shared/constants/dummy-data/hr/employees/submenus.dummy";
import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import {
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

const localBundles = new Map<string, EmployeeSubmenuBundle>();

function cloneSeedBundle(): EmployeeSubmenuBundle {
  return JSON.parse(
    JSON.stringify(DUMMY_EMPLOYEE_SUBMENU_BUNDLE),
  ) as EmployeeSubmenuBundle;
}

function getLocalBundle(employeeId: string): EmployeeSubmenuBundle {
  const existing = localBundles.get(employeeId);
  if (existing) return existing;
  const fresh = cloneSeedBundle();
  localBundles.set(employeeId, fresh);
  return fresh;
}

function pushActivity(
  bundle: EmployeeSubmenuBundle,
  item: Omit<EmployeeActivityItem, "id" | "timestampLabel">,
) {
  bundle.activity = [
    {
      ...item,
      id: generateTempId("act"),
      timestampLabel: "Baru saja",
    },
    ...bundle.activity,
  ];
}

function sectionUrl(employeeId: string, section: string): string {
  return `${EMPLOYEES_ENDPOINT}/${encodeURIComponent(employeeId)}/detail/${encodeURIComponent(section)}`;
}

export const employeeSubmenusApi = {
  getBundle: async (
    employeeId: string,
    signal?: AbortSignal,
  ): Promise<EmployeeSubmenuBundle> => {
    if (isDummyDataEnabled()) {
      return cloneSeedBundleOrCached(employeeId);
    }
    const response = await apiClient.get<ApiResponse<EmployeeSubmenuBundle>>(
      sectionUrl(employeeId, "bundle"),
      { signal },
    );
    return unwrapApiData(response);
  },

  addLeaveRequest: async (
    employeeId: string,
    payload: Omit<EmployeeLeaveItem, "id" | "status">,
  ): Promise<EmployeeLeaveItem> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      const created: EmployeeLeaveItem = {
        ...payload,
        id: generateTempId("lv"),
        status: "pending",
      };
      bundle.leave.requests = [created, ...bundle.leave.requests];
      pushActivity(bundle, {
        title: `Input ${payload.type}`,
        description: `${payload.dateRange} (${payload.days} hari)`,
        actor: "Demo Admin",
        category: "approval",
      });
      return created;
    }
    const response = await apiClient.post<ApiResponse<EmployeeLeaveItem>>(
      sectionUrl(employeeId, "leave"),
      payload,
    );
    return unwrapApiData(response);
  },

  decideLeaveRequest: async (
    employeeId: string,
    requestId: string,
    status: "approved" | "rejected",
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.leave.requests = bundle.leave.requests.map((item) => {
        if (item.id !== requestId) return item;
        if (item.status === "pending" && status === "approved") {
          bundle.leave.usedDays += item.days;
        }
        return { ...item, status, approvedBy: "Demo Admin" };
      });
      pushActivity(bundle, {
        title: status === "approved" ? "Cuti disetujui" : "Cuti ditolak",
        description: `ID pengajuan ${requestId}`,
        actor: "Demo Admin",
        category: "approval",
      });
      return;
    }
    await apiClient.patch(
      `${sectionUrl(employeeId, "leave")}/${encodeURIComponent(requestId)}`,
      { status },
    );
  },

  addOvertime: async (
    employeeId: string,
    payload: Omit<EmployeeOvertimeItem, "id" | "status" | "splNumber">,
  ): Promise<EmployeeOvertimeItem> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      const created: EmployeeOvertimeItem = {
        ...payload,
        id: generateTempId("ot"),
        splNumber: `SPL/2026/${Math.floor(100 + Math.random() * 899)}`,
        status: "pending",
      };
      bundle.overtime.items = [created, ...bundle.overtime.items];
      bundle.overtime.monthlyHours += payload.hours;
      pushActivity(bundle, {
        title: "Input SPL lembur",
        description: `${payload.dateLabel} (${payload.hours} jam)`,
        actor: "Demo Admin",
        category: "approval",
      });
      return created;
    }
    const response = await apiClient.post<ApiResponse<EmployeeOvertimeItem>>(
      sectionUrl(employeeId, "overtime"),
      payload,
    );
    return unwrapApiData(response);
  },

  decideOvertime: async (
    employeeId: string,
    itemId: string,
    status: "approved" | "rejected",
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.overtime.items = bundle.overtime.items.map((item) =>
        item.id === itemId ? { ...item, status } : item,
      );
      pushActivity(bundle, {
        title: status === "approved" ? "Lembur disetujui" : "Lembur ditolak",
        description: `ID SPL ${itemId}`,
        actor: "Demo Admin",
        category: "approval",
      });
      return;
    }
    await apiClient.patch(
      `${sectionUrl(employeeId, "overtime")}/${encodeURIComponent(itemId)}`,
      { status },
    );
  },

  addDocument: async (
    employeeId: string,
    payload: Pick<
      EmployeeDocumentItem,
      "slotName" | "fileName" | "note" | "isMandatory"
    >,
  ): Promise<EmployeeDocumentItem> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      const created: EmployeeDocumentItem = {
        id: generateTempId("doc"),
        slotName: payload.slotName,
        fileName: payload.fileName,
        mimeType: payload.fileName.toLowerCase().endsWith(".pdf")
          ? "application/pdf"
          : "image/jpeg",
        sizeLabel: "520 KB",
        updatedAtLabel: "Hari ini",
        updatedBy: "Demo Admin",
        status: payload.isMandatory ? "pending_verification" : "verified",
        note: payload.note,
        isMandatory: payload.isMandatory,
      };
      bundle.documents.items = [created, ...bundle.documents.items];
      if (payload.isMandatory) {
        bundle.documents.mandatoryCompleted = Math.min(
          bundle.documents.mandatoryTotal,
          bundle.documents.mandatoryCompleted + 1,
        );
      }
      pushActivity(bundle, {
        title: `Unggah ${payload.slotName}`,
        description: payload.fileName,
        actor: "Demo Admin",
        category: "document",
      });
      return created;
    }
    const response = await apiClient.post<ApiResponse<EmployeeDocumentItem>>(
      sectionUrl(employeeId, "documents"),
      payload,
    );
    return unwrapApiData(response);
  },

  verifyDocument: async (
    employeeId: string,
    docId: string,
    status: "verified" | "rejected",
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.documents.items = bundle.documents.items.map((item) =>
        item.id === docId ? { ...item, status, updatedBy: "Demo Admin" } : item,
      );
      pushActivity(bundle, {
        title:
          status === "verified" ? "Dokumen diverifikasi" : "Dokumen ditolak",
        description: `ID dokumen ${docId}`,
        actor: "Demo Admin",
        category: "document",
      });
      return;
    }
    await apiClient.patch(
      `${sectionUrl(employeeId, "documents")}/${encodeURIComponent(docId)}`,
      { status },
    );
  },

  addReimbursement: async (
    employeeId: string,
    payload: Omit<EmployeeReimbursementItem, "id" | "status">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.reimbursements = [
        { ...payload, id: generateTempId("rmb"), status: "pending" },
        ...bundle.reimbursements,
      ];
      pushActivity(bundle, {
        title: `Klaim ${payload.category} ditambahkan`,
        description: `${payload.title} • ${payload.amountLabel}`,
        actor: "Demo Admin",
        category: "payroll",
      });
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "reimbursements"), payload);
  },

  decideReimbursement: async (
    employeeId: string,
    id: string,
    status: "approved" | "rejected",
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.reimbursements = bundle.reimbursements.map((item) =>
        item.id === id ? { ...item, status } : item,
      );
      return;
    }
    await apiClient.patch(
      `${sectionUrl(employeeId, "reimbursements")}/${encodeURIComponent(id)}`,
      { status },
    );
  },

  addLoan: async (
    employeeId: string,
    payload: Omit<EmployeeLoanItem, "id" | "paidInstallments" | "status">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.loans = [
        {
          ...payload,
          id: generateTempId("ln"),
          paidInstallments: 0,
          status: "active",
        },
        ...bundle.loans,
      ];
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "loans"), payload);
  },

  payLoanInstallment: async (
    employeeId: string,
    loanId: string,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.loans = bundle.loans.map((item) => {
        if (item.id !== loanId) return item;
        const nextPaid = Math.min(
          item.totalInstallments,
          item.paidInstallments + 1,
        );
        return {
          ...item,
          paidInstallments: nextPaid,
          status: nextPaid >= item.totalInstallments ? "paid" : "active",
          remainingLabel:
            nextPaid >= item.totalInstallments ? "Lunas" : item.remainingLabel,
        };
      });
      pushActivity(bundle, {
        title: "Cicilan kas bon dicatat",
        description: `Pembayaran cicilan untuk ${loanId}`,
        actor: "Demo Admin",
        category: "payroll",
      });
      return;
    }
    await apiClient.post(
      `${sectionUrl(employeeId, "loans")}/${encodeURIComponent(loanId)}/pay`,
      {},
    );
  },

  addPerformanceNote: async (
    employeeId: string,
    payload: Omit<EmployeePerformanceItem, "id">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.performance.items = [
        { ...payload, id: generateTempId("prf") },
        ...bundle.performance.items,
      ];
      if (payload.kind === "review") {
        bundle.performance.latestScore = payload.score;
        bundle.performance.latestGrade = payload.grade;
      }
      if (payload.kind === "warning") {
        bundle.performance.activeWarningCount += 1;
      }
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "performance"), payload);
  },

  addCareerMilestone: async (
    employeeId: string,
    payload: Omit<EmployeeCareerItem, "id">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.career = [
        { ...payload, id: generateTempId("cr") },
        ...bundle.career,
      ];
      pushActivity(bundle, {
        title: payload.title,
        description: `SK ${payload.skNumber} • Efektif ${payload.effectiveDate}`,
        actor: "Demo Admin",
        category: "profile",
      });
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "career"), payload);
  },

  addLicense: async (
    employeeId: string,
    payload: Omit<EmployeeLicenseItem, "id" | "status">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.licenses = [
        { ...payload, id: generateTempId("lic"), status: "active" },
        ...bundle.licenses,
      ];
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "licenses"), payload);
  },

  deleteLicense: async (employeeId: string, id: string): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.licenses = bundle.licenses.filter((item) => item.id !== id);
      return;
    }
    await apiClient.delete(
      `${sectionUrl(employeeId, "licenses")}/${encodeURIComponent(id)}`,
    );
  },

  addFamilyMember: async (
    employeeId: string,
    payload: Omit<EmployeeFamilyMember, "id">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.family = [
        ...bundle.family,
        { ...payload, id: generateTempId("fam") },
      ];
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "family"), payload);
  },

  deleteFamilyMember: async (employeeId: string, id: string): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.family = bundle.family.filter((item) => item.id !== id);
      return;
    }
    await apiClient.delete(
      `${sectionUrl(employeeId, "family")}/${encodeURIComponent(id)}`,
    );
  },

  addEducation: async (
    employeeId: string,
    payload: Omit<EmployeeEducationItem, "id">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.education.items = [
        { ...payload, id: generateTempId("edu") },
        ...bundle.education.items,
      ];
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "education"), payload);
  },

  addAsset: async (
    employeeId: string,
    payload: Omit<EmployeeAssetItem, "id" | "status">,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.assets = [
        { ...payload, id: generateTempId("ast"), status: "assigned" },
        ...bundle.assets,
      ];
      return;
    }
    await apiClient.post(sectionUrl(employeeId, "assets"), payload);
  },

  toggleAssetStatus: async (
    employeeId: string,
    assetId: string,
  ): Promise<void> => {
    if (isDummyDataEnabled()) {
      const bundle = getLocalBundle(employeeId);
      bundle.assets = bundle.assets.map((item) =>
        item.id === assetId
          ? {
              ...item,
              status: item.status === "assigned" ? "returned" : "assigned",
            }
          : item,
      );
      return;
    }
    await apiClient.patch(
      `${sectionUrl(employeeId, "assets")}/${encodeURIComponent(assetId)}/toggle`,
      {},
    );
  },
};

function cloneSeedBundleOrCached(employeeId: string): EmployeeSubmenuBundle {
  return JSON.parse(
    JSON.stringify(getLocalBundle(employeeId)),
  ) as EmployeeSubmenuBundle;
}
