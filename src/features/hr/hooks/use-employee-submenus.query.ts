// src/features/hr/hooks/use-employee-submenus.query.ts

import { toast } from "@/design-system/components/toast";
import { employeeSubmenusService } from "@/features/hr/services/employee-submenus.service";
import type { VerificationDecision } from "@/design-system/components/feedback/verification-trigger/verification-trigger.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEmployeeSubmenuBundleQuery(employeeId?: string) {
  return useQuery({
    queryKey: queryKeys.hr.employees.section(employeeId ?? "", "bundle"),
    queryFn: ({ signal }) =>
      employeeSubmenusService.getBundle(employeeId!, signal),
    enabled: Boolean(employeeId),
  });
}

export function useEmployeeSubmenuMutations(employeeId: string) {
  const qc = useQueryClient();
  const invalidate = () => {
    void qc.invalidateQueries({
      queryKey: queryKeys.hr.employees.section(employeeId, "bundle"),
    });
  };

  return {
    addLeaveRequest: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addLeaveRequest>[1],
      ) => employeeSubmenusService.addLeaveRequest(employeeId, payload),
      onSuccess: invalidate,
    }),
    decideLeaveRequest: useMutation({
      mutationFn: (args: {
        requestId: string;
        decision: VerificationDecision;
      }) =>
        employeeSubmenusService.decideLeaveRequest(
          employeeId,
          args.requestId,
          args.decision === "approve" ? "approved" : "rejected",
        ),
      onSuccess: (_data, args) => {
        invalidate();
        if (args.decision === "approve") {
          toast.success("Pengajuan cuti disetujui.");
        } else {
          toast.info("Pengajuan cuti ditolak.");
        }
      },
    }),
    addOvertime: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addOvertime>[1],
      ) => employeeSubmenusService.addOvertime(employeeId, payload),
      onSuccess: invalidate,
    }),
    decideOvertime: useMutation({
      mutationFn: (args: { itemId: string; decision: VerificationDecision }) =>
        employeeSubmenusService.decideOvertime(
          employeeId,
          args.itemId,
          args.decision === "approve" ? "approved" : "rejected",
        ),
      onSuccess: (_data, args) => {
        invalidate();
        if (args.decision === "approve") {
          toast.success("SPL lembur disetujui.");
        } else {
          toast.info("SPL lembur ditolak.");
        }
      },
    }),
    addDocument: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addDocument>[1],
      ) => employeeSubmenusService.addDocument(employeeId, payload),
      onSuccess: invalidate,
    }),
    verifyDocument: useMutation({
      mutationFn: (args: {
        docId: string;
        decision: VerificationDecision;
        label: string;
      }) =>
        employeeSubmenusService.verifyDocument(
          employeeId,
          args.docId,
          args.decision === "approve" ? "verified" : "rejected",
        ),
      onSuccess: (_data, args) => {
        invalidate();
        toast.success(
          args.decision === "approve"
            ? `${args.label} diverifikasi.`
            : `${args.label} ditolak.`,
        );
      },
    }),
    addReimbursement: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addReimbursement>[1],
      ) => employeeSubmenusService.addReimbursement(employeeId, payload),
      onSuccess: invalidate,
    }),
    decideReimbursement: useMutation({
      mutationFn: (args: { id: string; decision: VerificationDecision }) =>
        employeeSubmenusService.decideReimbursement(
          employeeId,
          args.id,
          args.decision === "approve" ? "approved" : "rejected",
        ),
      onSuccess: (_data, args) => {
        invalidate();
        if (args.decision === "approve") {
          toast.success("Klaim disetujui.");
        } else {
          toast.info("Klaim ditolak.");
        }
      },
    }),
    addLoan: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addLoan>[1],
      ) => employeeSubmenusService.addLoan(employeeId, payload),
      onSuccess: invalidate,
    }),
    payLoanInstallment: useMutation({
      mutationFn: (loanId: string) =>
        employeeSubmenusService.payLoanInstallment(employeeId, loanId),
      onSuccess: invalidate,
    }),
    addPerformanceNote: useMutation({
      mutationFn: (
        payload: Parameters<
          typeof employeeSubmenusService.addPerformanceNote
        >[1],
      ) => employeeSubmenusService.addPerformanceNote(employeeId, payload),
      onSuccess: invalidate,
    }),
    addCareerMilestone: useMutation({
      mutationFn: (
        payload: Parameters<
          typeof employeeSubmenusService.addCareerMilestone
        >[1],
      ) => employeeSubmenusService.addCareerMilestone(employeeId, payload),
      onSuccess: invalidate,
    }),
    addLicense: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addLicense>[1],
      ) => employeeSubmenusService.addLicense(employeeId, payload),
      onSuccess: invalidate,
    }),
    deleteLicense: useMutation({
      mutationFn: (id: string) =>
        employeeSubmenusService.deleteLicense(employeeId, id),
      onSuccess: invalidate,
    }),
    addFamilyMember: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addFamilyMember>[1],
      ) => employeeSubmenusService.addFamilyMember(employeeId, payload),
      onSuccess: invalidate,
    }),
    deleteFamilyMember: useMutation({
      mutationFn: (id: string) =>
        employeeSubmenusService.deleteFamilyMember(employeeId, id),
      onSuccess: invalidate,
    }),
    addEducation: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addEducation>[1],
      ) => employeeSubmenusService.addEducation(employeeId, payload),
      onSuccess: invalidate,
    }),
    addAsset: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addAsset>[1],
      ) => employeeSubmenusService.addAsset(employeeId, payload),
      onSuccess: invalidate,
    }),
    toggleAssetStatus: useMutation({
      mutationFn: (assetId: string) =>
        employeeSubmenusService.toggleAssetStatus(employeeId, assetId),
      onSuccess: invalidate,
    }),
  };
}
