// src/features/ess/pages/ess.patrol.page.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import {
  useEssPatrolCheckInMutation,
  useEssPatrolTodayQuery,
} from "@/features/ess/hooks/use-ess.query";
import type { EssPatrolCheckpointItem } from "@/features/ess/types/ess-api.type";
import { enqueuePatrolEvent } from "@/features/ess/utils/patrol-offline-queue.utils";
import { PageTitle } from "@/features/shared/components/page-title";
import { generateTempId } from "@/shared/utils/api/api-response.utils";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { useMemo } from "react";

const COLUMNS: DataViewTableColumn<EssPatrolCheckpointItem>[] = [
  {
    key: "order",
    th: "Urutan",
    accessor: "order",
    dataType: "number",
    align: "center",
    width: "90px",
  },
  {
    key: "checkpoint",
    th: "Checkpoint",
    accessor: "checkpoint",
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.checkpoint}</P>,
  },
  { key: "site", th: "Site / Klien", accessor: "site", width: "160px" },
  {
    key: "time",
    th: "Waktu Scan",
    accessor: "time",
    align: "center",
    width: "120px",
  },
  {
    key: "sync",
    th: "Status Sinkron",
    accessor: "sync",
    align: "start",
    width: "150px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.sync}
      </Badge>
    ),
  },
];

export function EssPatrolPage() {
  const radii = useThemeRadii();
  const { data } = useEssPatrolTodayQuery();
  const checkInMutation = useEssPatrolCheckInMutation();
  const items = useMemo(() => data ?? [], [data]);

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "checkin",
          label: "Check-in Pos",
          icon: CheckCircleIcon,
          hidden: (row: EssPatrolCheckpointItem) =>
            row.sync !== "Belum Check-in",
          onClick: async (row: EssPatrolCheckpointItem) => {
            const event = {
              clientEventId: generateTempId("patrol-ev"),
              checkpointId: row.id,
              qrCodeToken: `QR-${row.id.toUpperCase()}`,
              scannedAt: new Date().toISOString(),
              latitude: -6.2,
              longitude: 106.8,
            };
            if (typeof navigator !== "undefined" && !navigator.onLine) {
              enqueuePatrolEvent(event);
              toast.info(
                `Offline: check-in ${row.checkpoint} masuk antrean sinkron.`,
              );
              return;
            }
            await checkInMutation.mutateAsync(event);
            toast.success(`Check-in ${row.checkpoint} berhasil disinkronkan.`);
          },
        },
      ] as DataViewItemActionsGenerator<EssPatrolCheckpointItem>[],
    }),
    [items, checkInMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Patroli / Checkpoint"}
        description={
          "Check-in sekuensial per pos patroli dengan dukungan antrean offline idempoten."
        }
      />
      <VStack
        flex={1}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        <DataViewTable.Root
          data={dataList.data}
          columns={dataList.columns}
          itemActions={dataList.itemActions}
          withNumbering={false}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={items.length}
          totalData={items.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
