// src/features/hr/components/employee-submenus/employment/employment-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Alert } from "@/design-system/components/feedback/alert/alert";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import {
  SubmenuMetricTile,
  SubmenuPanelLayout,
} from "@/features/hr/components/employee-submenus/submenu-shared";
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
    <SubmenuPanelLayout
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
      <VStack gap={2} px={4} w={"full"}>
        {data.contractAlert && (
          <Alert.Root status={"warning"}>
            <Alert.Indicator />

            <Alert.Content>
              <Alert.Title>{"Kontrak Segera Berakhir"}</Alert.Title>

              <Alert.Description>{data.contractAlert}</Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}

        <SimpleGrid columns={2} gap={2} w={"full"}>
          <SubmenuMetricTile
            label={"Status Kerja"}
            value={data.statusCode}
            colorPalette={"green"}
          />

          <SubmenuMetricTile label={"Masa Kerja"} value={data.tenureLabel} />
        </SimpleGrid>
      </VStack>

      <DetailSectionCard
        title={"Penempatan Aktif"}
        badge={
          <Badge variant={"subtle"} colorPalette={"green"}>
            {"Aktif"}
          </Badge>
        }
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
    </SubmenuPanelLayout>
  );
};
