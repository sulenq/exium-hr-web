// src/features/hr/components/employee-submenus/performance/performance-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Timeline } from "@/design-system/components/data-display/timeline/timeline";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { PerformanceOverview } from "@/features/hr/components/employee-submenus/performance/performance-overview";
import { PerformanceTimelineItem } from "@/features/hr/components/employee-submenus/performance/performance-timeline-item";
import {
  PERFORMANCE_COLUMNS,
  PERFORMANCE_FORM_FIELDS,
} from "@/features/hr/components/employee-submenus/performance/performance.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { useEmployeeSubmenuMutations } from "@/features/hr/hooks/use-employee-submenus.query";
import type {
  EmployeePerformanceItem,
  PerformanceSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const PerformanceSubmenuView = (props: PerformanceSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const modalKey = `emp-perf-create-${employee.id}`;
  const mutations = useEmployeeSubmenuMutations(employee.id);

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <MasterFormModal
            modalKey={modalKey}
            title={"Catat Evaluasi / Pembinaan"}
            fields={PERFORMANCE_FORM_FIELDS}
            isSubmitting={mutations.addPerformanceNote.isPending}
            onSubmitValues={async (v) => {
              await mutations.addPerformanceNote.mutateAsync({
                kind: String(v.kind) as EmployeePerformanceItem["kind"],
                period: String(v.period),
                score: Number(v.score),
                grade: String(v.grade),
                evaluator: String(v.evaluator),
                note: String(v.note),
              });
              toast.success("Catatan kinerja berhasil ditambahkan.");
            }}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Catat Evaluasi"}
            </Button>
          </MasterFormModal>

          <SubmenuHistoryModal
            modalKey={`emp-perf-history-${employee.id}`}
            title={"Riwayat Evaluasi & Disiplin"}
            subtitle={employee.name}
            data={data.items}
            columns={PERFORMANCE_COLUMNS}
            searchPlaceholder={"Cari periode, penilai, catatan..."}
            searchAccessor={(row) =>
              `${row.period} ${row.evaluator} ${row.grade} ${row.note}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Evaluasi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <VStack gap={3} p={4} w={"full"}>
        {data.activeWarningCount > 0 && (
          <Alert.Root status={"error"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{`${data.activeWarningCount} surat peringatan aktif`}</Alert.Title>
            </Alert.Content>
          </Alert.Root>
        )}

        <PerformanceOverview data={data} />
      </VStack>

      <EmployeeDetailSubmenuSection title={"Riwayat Evaluasi & Disiplin"}>
        <VStack px={3} py={3} w={"full"}>
          <Timeline.Root>
            {data.items.slice(0, 4).map((item) => (
              <PerformanceTimelineItem key={item.id} item={item} />
            ))}
          </Timeline.Root>
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
