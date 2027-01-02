// src/features/hr/components/employee-submenus/payroll/payroll-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { PayrollHistoryItem } from "@/features/hr/components/employee-submenus/payroll/payroll-history-item";
import { PayrollOverview } from "@/features/hr/components/employee-submenus/payroll/payroll-overview";
import { PAYROLL_HISTORY_COLUMNS } from "@/features/hr/components/employee-submenus/payroll/payroll.constants";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  EmployeeDetailSubmenuPanelLayout,
  EmployeeDetailSubmenuSection,
} from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { PayrollSubmenuViewProps } from "@/features/hr/types/employee-submenus.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { isEmptyArray } from "@/shared/utils/data/array";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Fragment } from "react";

export const PayrollSubmenuView = (props: PayrollSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Derived Values
  const historyItems = data.history ?? [];

  return (
    <EmployeeDetailSubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <Button
            primary={true}
            w={"full"}
            onClick={() => {
              exportRowsToCsv(
                ["Komponen", "Tipe", "Nominal"],
                data.lines.map((line) => [line.label, line.kind, line.amount]),
                `slip-${employee.name.toLowerCase().replace(/\s+/g, "-")}.csv`,
              );
              toast.success("Slip gaji CSV berhasil diunduh.");
            }}
          >
            <AppIcon icon={DownloadSimpleIcon} />
            {"Unduh Slip Gaji (CSV)"}
          </Button>

          <SubmenuHistoryModal
            modalKey={`emp-payroll-history-${employee.id}`}
            title={"Riwayat Slip Gaji"}
            subtitle={employee.name}
            data={historyItems}
            columns={PAYROLL_HISTORY_COLUMNS}
            searchPlaceholder={"Cari periode, tanggal bayar..."}
            searchAccessor={(row) =>
              `${row.periodLabel} ${row.paidAtLabel} ${row.netAmount}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Slip Gaji"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <Box p={4} w={"full"}>
        <PayrollOverview data={data} />
      </Box>

      <EmployeeDetailSubmenuSection title={"Rincian Komponen Slip Gaji"}>
        {data.lines.map((line, idx) => (
          <Fragment key={line.label}>
            {idx > 0 && <Separator />}

            <HStack justify={"space-between"} px={3} py={3} gap={3}>
              <P color={"fg.subtle"}>{line.label}</P>

              <P
                fontVariantNumeric={"tabular-nums"}
                color={line.kind === "deduction" ? "red.fg" : undefined}
              >
                {line.amount}
              </P>
            </HStack>
          </Fragment>
        ))}
      </EmployeeDetailSubmenuSection>

      <DetailSectionCard
        title={"Pajak, BPJS & Rekening"}
        fields={[
          {
            label: "Bank Payroll",
            value: `${data.bankLabel} • ${data.bankAccount}`,
            mono: true,
            copyable: true,
          },
          { label: "Status PTKP", value: data.ptkpCode },
          {
            label: "NPWP / NIK Pajak",
            value: data.npwp,
            mono: true,
            copyable: true,
          },
          {
            label: "BPJS Kesehatan",
            value: data.bpjsKesehatan,
            mono: true,
            copyable: true,
          },
          {
            label: "BPJS Ketenagakerjaan",
            value: data.bpjsKetenagakerjaan,
            mono: true,
            copyable: true,
          },
        ]}
      />

      <EmployeeDetailSubmenuSection
        title={"Riwayat Slip Gaji"}
        action={
          !isEmptyArray(historyItems) && (
            <P fontSize={"sm"} color={"fg.subtle"} whiteSpace={"nowrap"}>
              {historyItems.length > 3
                ? `3 dari ${historyItems.length}`
                : `${historyItems.length} slip`}
            </P>
          )
        }
      >
        <VStack gap={2} w={"full"}>
          {historyItems.slice(0, 3).map((item) => (
            <PayrollHistoryItem key={item.id} item={item} />
          ))}
        </VStack>
      </EmployeeDetailSubmenuSection>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
