// src/features/ess/pages/ess.cash-advance.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import {
  DUMMY_ESS_CASH_ADVANCE_ITEMS,
  DUMMY_ESS_CASH_ADVANCE_SUMMARY,
} from "@/shared/constants/dummy-data/ess/cash-advance.dummy";
import { PlusIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_ESS_CASH_ADVANCE_ITEMS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "130px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "reason",
    th: "Keterangan",
    accessor: "reason",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "amount",
    th: "Nominal",
    accessor: "amount",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "140px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.amountLabel}
      </P>
    ),
  },
  {
    key: "tenor",
    th: "Tenor",
    accessor: "tenorMonths",
    dataType: "number",
    sortable: true,
    align: "center",
    width: "100px",
    cell: (row) => <P>{row.tenorLabel}</P>,
  },
  {
    key: "installment",
    th: "Potong Gaji",
    accessor: "installment",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "160px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{row.installmentLabel}</P>
    ),
  },
  {
    key: "remaining",
    th: "Progres",
    accessor: "remainingLabel",
    align: "center",
    width: "110px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function EssCashAdvancePage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kas Bon"}
        description={
          "Ajukan kas bon dengan pilihan tenor yang terhubung otomatis ke potongan penggajian."
        }
        actions={
          <Button primary={true} variant={"ghost"}>
            <AppIcon icon={PlusIcon} />
            {"Ajukan Kas Bon"}
          </Button>
        }
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_ESS_CASH_ADVANCE_SUMMARY.map((item) => (
            <StatCard.Root key={item.label}>
              <StatCard.Header>
                <StatCard.Label>{item.label}</StatCard.Label>

                {item.badge && (
                  <Badge
                    variant={"subtle"}
                    colorPalette={item.badgeColorPalette ?? "neutral"}
                  >
                    {item.badge}
                  </Badge>
                )}
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value
                  primary={item.primary}
                  colorPalette={item.valueColorPalette}
                >
                  {item.value}
                </StatCard.Value>

                {item.helper && (
                  <StatCard.Helper>{item.helper}</StatCard.Helper>
                )}
              </StatCard.Body>

              {(item.progress !== undefined || item.trend) && (
                <StatCard.Footer flexDir={"column"} align={"stretch"} gap={2}>
                  {item.progress !== undefined && (
                    <Progress.Root
                      value={item.progress}
                      colorPalette={item.progressColorPalette ?? "blue"}
                      w={"full"}
                    >
                      <Progress.Track>
                        <Progress.Range />
                      </Progress.Track>
                    </Progress.Root>
                  )}

                  {item.trend && (
                    <Sparkline
                      data={[...item.trend]}
                      dataKey={"value"}
                      color={item.trendColor}
                      width={"full"}
                      height={"36px"}
                    />
                  )}
                </StatCard.Footer>
              )}
            </StatCard.Root>
          ))}
        </SimpleGrid>

        <VStack
          flex={1}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={DUMMY_ESS_CASH_ADVANCE_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_ESS_CASH_ADVANCE_ITEMS.length}
            totalData={DUMMY_ESS_CASH_ADVANCE_ITEMS.length}
          />
        </VStack>
      </VStack>
    </AppContentContainer>
  );
}
