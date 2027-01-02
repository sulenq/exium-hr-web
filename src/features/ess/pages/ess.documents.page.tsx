// src/features/ess/pages/ess.documents.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { Tabs } from "@/design-system/components/disclosure/tabs/tabs";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { pickChartPalettes } from "@/shared/utils/style/chart-palette.utils";
import {
  DUMMY_DOCUMENT_ITEMS,
  DUMMY_MANDATORY_DOCUMENT_ITEMS,
} from "@/shared/constants/dummy-data/ess/documents.dummy";
import {
  ClockCounterClockwiseIcon,
  DownloadSimpleIcon,
  HardDriveIcon,
  ShieldCheckIcon,
  UploadSimpleIcon,
} from "@phosphor-icons/react";
import { useMemo } from "react";

const MANDATORY_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_MANDATORY_DOCUMENT_ITEMS)[number]
>[] = [
  {
    key: "slot",
    th: "Dokumen Wajib",
    accessor: "slot",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <VStack gap={1}>
        <P fontWeight={"medium"}>{row.slot}</P>

        <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
          {row.fileName === "-"
            ? "Belum ada file"
            : `${row.fileName} • ${row.size}`}
        </P>
      </VStack>
    ),
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "160px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
  {
    key: "updatedBy",
    th: "Diperbarui oleh",
    accessor: "updatedBy",
    width: "200px",
    cell: (row) => (
      <VStack gap={1}>
        <P>{row.updatedBy}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {row.updatedAtLabel}
        </P>
      </VStack>
    ),
  },
  {
    key: "reviewedBy",
    th: "Ditinjau oleh",
    accessor: "reviewedBy",
    width: "210px",
    cell: (row) => (
      <VStack gap={1}>
        <P>{row.reviewedBy}</P>

        <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
          {row.reviewNote}
        </P>
      </VStack>
    ),
  },
];

const OTHER_DOCUMENT_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_DOCUMENT_ITEMS)[number]
>[] = [
  {
    key: "name",
    th: "Nama Dokumen",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "category",
    th: "Kategori",
    accessor: "category",
    sortable: true,
    width: "140px",
  },
  {
    key: "updatedBy",
    th: "Diperbarui oleh",
    accessor: "updatedBy",
    width: "180px",
  },
  {
    key: "size",
    th: "Ukuran",
    accessor: "size",
    align: "end",
    width: "110px",
  },
  {
    key: "updatedAt",
    th: "Tanggal",
    accessor: "updatedAt",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P>{row.updatedAtLabel}</P>,
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function EssDocumentsPage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const [, secondaryPalette] = pickChartPalettes(themeColorPalette, 2);
  const mandatoryActions = useMemo<
    DataViewItemActionsGenerator<
      (typeof DUMMY_MANDATORY_DOCUMENT_ITEMS)[number]
    >[]
  >(
    () => [
      {
        key: "upload",
        label: "Unggah / Perbarui",
        icon: UploadSimpleIcon,
        onClick: (row) => {
          toast.info(
            `Pembaruan ${row.slot} masuk status Perlu Verifikasi HR — demo`,
          );
        },
      },
      {
        key: "download",
        label: "Unduh",
        icon: DownloadSimpleIcon,
        disabled: (row) => row.fileName === "-",
        onClick: (row) => {
          toast.info(`Mengunduh ${row.fileName} (demo)`);
        },
      },
      {
        key: "history",
        label: "Riwayat",
        icon: ClockCounterClockwiseIcon,
        onClick: (row) => {
          toast.info(`Riwayat audit ${row.slot} dari audit_logs — demo`);
        },
      },
    ],
    [],
  );

  const otherActions = useMemo<
    DataViewItemActionsGenerator<(typeof DUMMY_DOCUMENT_ITEMS)[number]>[]
  >(
    () => [
      {
        key: "download",
        label: "Unduh",
        icon: DownloadSimpleIcon,
        onClick: (row) => {
          toast.info(`Mengunduh ${row.name} (demo)`);
        },
      },
    ],
    [],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Dokumen"}
        description={
          "Kelola slot dokumen wajib (verifikasi HR saat diubah) serta arsip penyimpanan pribadi Anda."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => {
              toast.info(
                "Unggah dokumen (maks. 5 MB • PDF/JPG/PNG/DOCX) — demo",
              );
            }}
          >
            <AppIcon icon={UploadSimpleIcon} />
            {"Unggah Dokumen"}
          </Button>
        }
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          <StatCard.Root variant={"solid"} primary={true}>
            <StatCard.Header>
              <StatCard.Label>{"Dokumen Wajib"}</StatCard.Label>

              <Badge
                variant={"subtle"}
                bg={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`}
                color={`${themeColorPalette}.contrast`}
              >
                {"1 perlu verifikasi"}
              </Badge>
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>{"6 / 9"}</StatCard.Value>

              <StatCard.Helper>
                {"1 perlu verifikasi • 1 ditolak • 1 kosong"}
              </StatCard.Helper>
            </StatCard.Body>

            <StatCard.Footer>
              <SegmentedProgress
                value={6}
                max={9}
                activeColor={`${themeColorPalette}.contrast`}
                trackColor={`color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 22%, transparent)`}
              />
            </StatCard.Footer>
          </StatCard.Root>

          <StatCard.Root>
            <StatCard.Header>
              <StatCard.Label>{"Penyimpanan Pribadi"}</StatCard.Label>

              <Badge variant={"subtle"} colorPalette={"neutral"}>
                {"3,6%"}
              </Badge>
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>{"1,8 / 50 MB"}</StatCard.Value>

              <StatCard.Helper>
                {"Maks. 5 MB/file • PDF, JPG, PNG, DOCX"}
              </StatCard.Helper>
            </StatCard.Body>

            <StatCard.Footer>
              <Progress.Root
                value={4}
                colorPalette={secondaryPalette}
                w={"full"}
              >
                <Progress.Track>
                  <Progress.Range />
                </Progress.Track>
              </Progress.Root>
            </StatCard.Footer>
          </StatCard.Root>
        </SimpleGrid>

        <Tabs.Root
          defaultValue={"mandatory"}
          variant={"line"}
          display={"flex"}
          flexDir={"column"}
          flex={1}
          w={"full"}
        >
          <Tabs.List gap={2}>
            <Tabs.Trigger value={"mandatory"}>
              <HStack gap={2} align={"center"}>
                <AppIcon icon={ShieldCheckIcon} />
                {"Dokumen Wajib"}
              </HStack>
            </Tabs.Trigger>

            <Tabs.Trigger value={"others"}>
              <HStack gap={2} align={"center"}>
                <AppIcon icon={HardDriveIcon} />
                {"Dokumen Lainnya"}
              </HStack>
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content
            value={"mandatory"}
            flex={1}
            minH={0}
            pt={4}
            css={{
              "&:not([hidden])": { display: "flex", flexDirection: "column" },
            }}
          >
            <VStack flex={1} minH={0} gap={3} w={"full"}>
              <P fontSize={"sm"} color={"fg.muted"}>
                {
                  "Pembaruan dokumen wajib disimpan sebagai pengajuan berstatus Perlu Verifikasi; versi aktif lama tetap berlaku sampai diverifikasi HR."
                }
              </P>

              <VStack
                flex={1}
                rounded={radii.container}
                bg={"bg.body"}
                overflow={"hidden"}
                w={"full"}
              >
                <DataViewTable.Root
                  data={DUMMY_MANDATORY_DOCUMENT_ITEMS}
                  columns={MANDATORY_COLUMNS}
                  itemActions={mandatoryActions}
                  withStickyMenu={true}
                >
                  <DataViewTable.Header />
                  <DataViewTable.Body />
                </DataViewTable.Root>

                <DataViewFooter
                  page={1}
                  pageSize={20}
                  currentDataLength={DUMMY_MANDATORY_DOCUMENT_ITEMS.length}
                  totalData={DUMMY_MANDATORY_DOCUMENT_ITEMS.length}
                />
              </VStack>
            </VStack>
          </Tabs.Content>

          <Tabs.Content
            value={"others"}
            flex={1}
            minH={0}
            pt={4}
            css={{
              "&:not([hidden])": { display: "flex", flexDirection: "column" },
            }}
          >
            <VStack flex={1} minH={0} gap={3} w={"full"}>
              <P fontSize={"sm"} color={"fg.muted"}>
                {
                  "Ruang arsip pribadi untuk menyimpan sertifikat tambahan, surat keterangan, atau berkas pendukung (maks. 5 MB per file, kuota 50 MB)."
                }
              </P>

              <VStack
                flex={1}
                rounded={radii.container}
                bg={"bg.body"}
                overflow={"hidden"}
                w={"full"}
              >
                <DataViewTable.Root
                  data={DUMMY_DOCUMENT_ITEMS}
                  columns={OTHER_DOCUMENT_COLUMNS}
                  itemActions={otherActions}
                  withStickyMenu={true}
                >
                  <DataViewTable.Header />
                  <DataViewTable.Body />
                </DataViewTable.Root>

                <DataViewFooter
                  page={1}
                  pageSize={20}
                  currentDataLength={DUMMY_DOCUMENT_ITEMS.length}
                  totalData={DUMMY_DOCUMENT_ITEMS.length}
                />
              </VStack>
            </VStack>
          </Tabs.Content>
        </Tabs.Root>
      </VStack>
    </AppContentContainer>
  );
}
