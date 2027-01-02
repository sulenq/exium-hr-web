// src/features/hr/components/employee-submenus/employment/employment-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { EmploymentOverview } from "@/features/hr/components/employee-submenus/employment/employment-overview";
import { EmployeeDetailSubmenuPanelLayout } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { EmploymentSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { ArrowsLeftRightIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

export const EmploymentSubmenuView = (props: EmploymentSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Hooks
  const navigate = useNavigate();

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <Button
          variant={"outline"}
          w={"full"}
          onClick={() => {
            void navigate({ to: "/hr/employees/transfers" });
          }}
        >
          <AppIcon icon={ArrowsLeftRightIcon} />
          {"Buat Pengajuan Mutasi / Rotasi"}
        </Button>
      }
    >
      <VStack gap={3} p={4} w={"full"}>
        {data.contractAlert && (
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{data.contractAlert}</Alert.Title>
            </Alert.Content>
          </Alert.Root>
        )}

        <EmploymentOverview data={data} />
      </VStack>

      <DetailSectionCard
        title={"Penempatan Aktif"}
        fields={[
          { label: "Tanggal Bergabung", value: data.joinDate },
          {
            label: "Berakhir Kontrak",
            value: data.contractEndDate ?? "Permanen (PKWTT)",
          },
          {
            label: "Jabatan & Grade",
            value: `${data.position} • ${data.grade}`,
          },
          { label: "Divisi / Unit", value: data.department },
          {
            label: "Cabang / Site",
            value: `${data.branch} • ${data.clientSite}`,
          },
          { label: "Atasan Langsung", value: data.supervisorName },
          {
            label: "Nomor SK",
            value: data.skNumber,
            mono: true,
            copyable: true,
          },
        ]}
      />

      <DetailSectionCard
        title={"Kebijakan Kerja & Payroll"}
        fields={[
          { label: "Pola Jadwal", value: data.scheduleType },
          { label: "Kebijakan Lembur", value: data.overtimePolicy },
          { label: "Struktur Gaji", value: data.payrollStructure },
          { label: "Siklus Penggajian", value: data.payrollSchedule },
          { label: "Status PTKP", value: data.ptkpCode },
        ]}
      />
    </EmployeeDetailSubmenuPanelLayout>
  );
};
