// src/features/hr/components/employee-submenus/attendance/attendance-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { CreateAttendanceCorrectionTrigger } from "@/features/hr/components/attendance/create-attendance-correction.trigger";
import { AttendanceItem } from "@/features/hr/components/employee-submenus/attendance/attendance-item";
import { AttendanceOverview } from "@/features/hr/components/employee-submenus/attendance/attendance-overview";
import { ATTENDANCE_COLUMNS } from "@/features/hr/components/employee-submenus/attendance/attendance.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { AttendanceSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

export const AttendanceSubmenuView = (props: AttendanceSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <CreateAttendanceCorrectionTrigger
            modalKey={`emp-att-corr-create-${employee.id}`}
            defaultEmployeeId={employee.id}
            defaultEmployeeName={employee.name}
            lockEmployee={true}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Koreksi / Anulir"}
            </Button>
          </CreateAttendanceCorrectionTrigger>

          <SubmenuHistoryModal
            modalKey={`emp-att-history-${employee.id}`}
            title={"Riwayat Kehadiran"}
            subtitle={employee.name}
            data={data.logs}
            columns={ATTENDANCE_COLUMNS}
            searchPlaceholder={"Cari tanggal, shift, status..."}
            searchAccessor={(row) =>
              `${row.dateLabel} ${row.shift} ${row.statusLabel} ${row.note ?? ""}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Presensi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <AttendanceOverview data={data} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Riwayat Kehadiran Terbaru"}>
        <VStack gap={2} w={"full"}>
          {data.logs.slice(0, 5).map((log) => (
            <AttendanceItem key={log.id} log={log} />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
