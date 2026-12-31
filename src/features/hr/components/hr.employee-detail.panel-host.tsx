// src/features/hr/components/hr.employee-detail.panel-host.tsx

import { useContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import type { ContextPanelRestoreEntry } from "@/design-system/components/overlay/context-panel/context-panel.type";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import {
  HrEmployeeDetailContextPanel,
  HrEmployeeDetailSubmenuContextPanel,
} from "@/features/hr/components/hr.employee-detail.context-panel";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { EMPLOYEE_FORM_FIELDS } from "@/features/hr/constants/hr-employee-form-fields.constant";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import {
  useEmployeeDetailQuery,
  useUpdateEmployeeMutation,
} from "@/features/hr/hooks/use-employees.query";
import type { EmployeeStatus } from "@/features/hr/types/employees.type";
import { useEffect, useRef } from "react";

const PANEL_EDIT_MODAL_KEY = "hr-employee-panel-edit";

/**
 * Single URL-driven ContextPanel host for Employee Detail across all HR pages.
 * Syncs `?panel=employee.<id>` and `?panel=employee.<id>.<section>` cleanly.
 */
export const HrEmployeeDetailPanelHost = () => {
  // Contexts
  const { restore } = useContextPanel();

  // Hooks
  const {
    segments: panelSegments,
    push: pushPanel,
    back: backPanel,
    close: closePanel,
  } = useContextPanelDisclosure({ panelKey: "employee" });
  const employeeId = panelSegments[0];
  const sectionKey = panelSegments[1];

  const { data: employee } = useEmployeeDetailQuery(employeeId);
  const { open: openEditModal } = usePopDisclosure({
    modalKey: PANEL_EDIT_MODAL_KEY,
  });
  const updateMutation = useUpdateEmployeeMutation();

  // Refs
  const wasSyncedRef = useRef(false);

  // Effects
  useEffect(() => {
    if (!employeeId) {
      if (wasSyncedRef.current) {
        wasSyncedRef.current = false;
        restore([]);
      }
      return;
    }

    if (!employee) {
      return;
    }

    const summary = {
      id: employee.id,
      nip: employee.nip,
      name: employee.name,
      role: employee.role,
      department: employee.department,
      branch: employee.branch,
      status: employee.statusLabel,
      colorPalette: employee.colorPalette,
    };

    const entries: ContextPanelRestoreEntry[] = [
      {
        key: employee.id,
        content: (
          <HrEmployeeDetailContextPanel
            employee={summary}
            onSelectMenu={(menuKey) => {
              pushPanel(menuKey);
            }}
            onEdit={() => {
              openEditModal();
            }}
          />
        ),
        options: { maxW: "440px" },
      },
    ];

    if (sectionKey) {
      const menu = EMPLOYEE_SUBMENUS.find((item) => item.key === sectionKey);
      if (menu) {
        entries.push({
          key: `${employee.id}.${menu.key}`,
          content:
            menu.key === "profile" ? (
              <HrEmployeeDetailProfileContextPanel
                employee={summary}
                onEdit={() => {
                  openEditModal();
                }}
              />
            ) : (
              <HrEmployeeDetailSubmenuContextPanel
                employee={summary}
                menu={menu}
              />
            ),
          options: { maxW: "440px" },
        });
      }
    }

    wasSyncedRef.current = true;
    restore(entries, { onBack: backPanel, onClose: closePanel });
  }, [
    employeeId,
    sectionKey,
    employee,
    restore,
    pushPanel,
    backPanel,
    closePanel,
    openEditModal,
  ]);

  return (
    <MasterFormModal
      modalKey={PANEL_EDIT_MODAL_KEY}
      title={"Edit Karyawan"}
      fields={EMPLOYEE_FORM_FIELDS}
      initialValues={
        employee
          ? {
              nip: employee.nip,
              name: employee.name,
              role: employee.role,
              department: employee.department,
              branch: employee.branch,
              email: employee.email,
              phone: employee.phone,
              lastEducationInstitution: employee.lastEducationInstitution,
              lastEducationMajor: employee.lastEducationMajor,
              status: employee.status,
            }
          : undefined
      }
      isSubmitting={updateMutation.isPending}
      onSubmitValues={async (v) => {
        if (!employee) return;
        await updateMutation.mutateAsync({
          id: employee.id,
          payload: {
            nip: String(v.nip),
            name: String(v.name),
            role: String(v.role),
            department: String(v.department),
            branch: String(v.branch),
            email: String(v.email || ""),
            phone: String(v.phone || ""),
            lastEducationInstitution: String(v.lastEducationInstitution || ""),
            lastEducationMajor: String(v.lastEducationMajor || ""),
            status: String(v.status) as EmployeeStatus,
          },
        });
        toast.success(`Data ${String(v.name)} berhasil diperbarui.`);
      }}
    />
  );
};
