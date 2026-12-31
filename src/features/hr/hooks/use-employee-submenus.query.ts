// src/features/hr/hooks/use-employee-submenus.query.ts

import { employeeSubmenusService } from "@/features/hr/services/employee-submenus.service";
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
        status: "approved" | "rejected";
      }) =>
        employeeSubmenusService.decideLeaveRequest(
          employeeId,
          args.requestId,
          args.status,
        ),
      onSuccess: invalidate,
    }),
    addOvertime: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addOvertime>[1],
      ) => employeeSubmenusService.addOvertime(employeeId, payload),
      onSuccess: invalidate,
    }),
    decideOvertime: useMutation({
      mutationFn: (args: { itemId: string; status: "approved" | "rejected" }) =>
        employeeSubmenusService.decideOvertime(
          employeeId,
          args.itemId,
          args.status,
        ),
      onSuccess: invalidate,
    }),
    addDocument: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addDocument>[1],
      ) => employeeSubmenusService.addDocument(employeeId, payload),
      onSuccess: invalidate,
    }),
    verifyDocument: useMutation({
      mutationFn: (args: { docId: string; status: "verified" | "rejected" }) =>
        employeeSubmenusService.verifyDocument(
          employeeId,
          args.docId,
          args.status,
        ),
      onSuccess: invalidate,
    }),
    addReimbursement: useMutation({
      mutationFn: (
        payload: Parameters<typeof employeeSubmenusService.addReimbursement>[1],
      ) => employeeSubmenusService.addReimbursement(employeeId, payload),
      onSuccess: invalidate,
    }),
    decideReimbursement: useMutation({
      mutationFn: (args: { id: string; status: "approved" | "rejected" }) =>
        employeeSubmenusService.decideReimbursement(
          employeeId,
          args.id,
          args.status,
        ),
      onSuccess: invalidate,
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

