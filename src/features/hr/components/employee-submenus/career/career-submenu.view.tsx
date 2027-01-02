// src/features/hr/components/employee-submenus/career/career-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { CareerTimelineItem } from "@/features/hr/components/employee-submenus/career/career-timeline-item";
import {
  CAREER_COLUMNS,
  CAREER_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/career/career.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  CareerSubmenuViewProps,
  EmployeeCareerItem,
} from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const CareerSubmenuView = (props: CareerSubmenuViewProps) => {
  // Props
  const { employee, menu, items } = props;

  // Hooks
  const modalKey = `emp-career-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Tambah Riwayat Karir / Mutasi"}
            fields={CAREER_FORM_FIELDS}
            isSubmitting={mutations.addCareerMilestone.isPending}
            onSubmitValues={async (v) => {
              await mutations.addCareerMilestone.mutateAsync({
                kind: String(v.kind) as EmployeeCareerItem["kind"],
                title: String(v.title),
                effectiveDate: String(v.effectiveDate),
                unitLabel: String(v.unitLabel),
                skNumber: String(v.skNumber),
              });
              toast.success("Riwayat karir berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Riwayat"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-career-history-${employee.id}`}
            title={"Jejak Karir & SK"}
            subtitle={employee.name}
            data={items}
            columns={CAREER_COLUMNS}
            searchPlaceholder={"Cari jabatan, unit, nomor SK..."}
            searchAccessor={(row) =>
              `${row.title} ${row.unitLabel} ${row.skNumber} ${row.effectiveDate}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Riwayat Karir"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <EmployeeDetailSubmenuSection>
        <VStack px={3} py={3} w={"full"}>
          <Timeline.Root>
            {items.slice(0, 5).map((item) => (
              <CareerTimelineItem key={item.id} item={item} />
            ))}
          </Timeline.Root>
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
