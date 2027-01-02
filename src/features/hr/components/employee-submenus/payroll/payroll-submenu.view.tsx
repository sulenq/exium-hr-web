// src/features/hr/components/employee-submenus/payroll/payroll-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { MaskedText } from "@/design-system/components/data-display/masked-text/masked-text";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type {
  EmployeePayrollHistoryItem,
  PayrollSubmenuViewProps,
} from "@/features/hr/types/employee-submenus.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Fragment } from "react";

const PAYROLL_HISTORY_COLUMNS: DataViewTableColumn<EmployeePayrollHistoryItem>[] =
  [
    {
      key: "periodLabel",
      th: "Periode",
      accessor: "periodLabel",
      sortable: true,
      width: "minmax(160px, 1fr)",
      cell: (row) => <P fontWeight={"medium"}>{row.periodLabel}</P>,
    },
    {
      key: "grossAmount",
      th: "Bruto",
      accessor: "grossAmount",
      align: "end",
      width: "150px",
    },
    {
      key: "deductionAmount",
      th: "Potongan",
      accessor: "deductionAmount",
      align: "end",
      width: "140px",
    },
    {
      key: "netAmount",
      th: "Take Home Pay",
      accessor: "netAmount",
      align: "end",
      width: "160px",
      cell: (row) => (
        <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
          {row.netAmount}
        </P>
      ),
    },
    {
      key: "paidAtLabel",
      th: "Tanggal Bayar",
      accessor: "paidAtLabel",
      width: "140px",
    },
    {
      key: "status",
      th: "Status",
      accessor: "status",
      align: "start",
      width: "120px",
      cell: (row) => (
        <Badge
          variant={"subtle"}
          colorPalette={row.status === "paid" ? "green" : "orange"}
        >
          {row.status === "paid" ? "Dibayar" : "Diproses"}
        </Badge>
      ),
    },
  ];

export const PayrollSubmenuView = (props: PayrollSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const historyItems = data.history ?? [];

  return (
    <SubmenuPanelLayout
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
      <SubmenuSection title={`Take Home Pay • ${data.periodLabel}`}>
        <VStack
          gap={2}
          px={3}
          py={3}
          bg={"bg.subtle"}
          rounded={radii.component}
        >
          <MaskedText
            value={data.netAmount}
            maskLength={14}
            defaultVisible={false}
          />

          <P fontSize={"sm"} color={"fg.subtle"}>
            {`Bruto ${data.grossAmount} • Potongan ${data.deductionAmount} • Bayar ${data.paidAtLabel}`}
          </P>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Rincian Komponen Slip Gaji"}>
        {data.lines.map((line, idx) => (
          <Fragment key={line.label}>
            {idx > 0 && <Separator />}

            <HStack justify={"space-between"} px={3} py={3} gap={3}>
              <P color={"fg.muted"}>{line.label}</P>

              <P
                fontWeight={"medium"}
                fontVariantNumeric={"tabular-nums"}
                color={line.kind === "deduction" ? "red.fg" : undefined}
              >
                {line.amount}
              </P>
            </HStack>
          </Fragment>
        ))}
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Slip Gaji"}>
        <VStack gap={2} w={"full"}>
          {historyItems.slice(0, 3).map((item) => (
            <SubmenuListItem
              key={item.id}
              title={item.periodLabel}
              meta={`Dibayar ${item.paidAtLabel} • ${item.netAmount}`}
              right={
                <Badge
                  variant={"subtle"}
                  colorPalette={item.status === "paid" ? "green" : "orange"}
                >
                  {item.status === "paid" ? "Dibayar" : "Diproses"}
                </Badge>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>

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
    </SubmenuPanelLayout>
  );
};
