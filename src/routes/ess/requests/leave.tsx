// src/routes/ess/requests/leave.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import {
  DUMMY_LEAVE_QUOTAS,
  DUMMY_LEAVE_REQUESTS,
} from "@/shared/constants/dummy-data/ess/requests/leave.dummy";

const LEAVE_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_LEAVE_REQUESTS)[number]
>[] = [
  {
    key: "type",
    th: "Jenis Cuti",
    accessor: "type",
    sortable: true,
    width: "200px",
    cell: (row) => <P fontWeight={"medium"}>{row.type}</P>,
  },
  {
    key: "dateRange",
    th: "Tanggal",
    accessor: "dateRange",
    width: "170px",
  },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.days} hari`}</P>,
  },
  {
    key: "reason",
    th: "Alasan",
    accessor: "reason",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/ess/requests/leave")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Cuti & Izin"}
          description={
            "Ajukan cuti atau izin dan pantau status persetujuannya."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />

              {"Ajukan Cuti"}
            </Button>
          }
        />

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {DUMMY_LEAVE_QUOTAS.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {item.label}
              </P>

              <Heading size={"lg"}>{item.value}</Heading>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {item.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_LEAVE_REQUESTS}
            columns={LEAVE_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_LEAVE_REQUESTS.length}
            totalData={DUMMY_LEAVE_REQUESTS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
