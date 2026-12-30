// src/routes/hr/employees/index.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { EyeIcon, PencilSimpleIcon, PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";

const EMPLOYEE_STATS = [
  { label: "Total Karyawan", value: "128", helper: "Aktif di seluruh cabang" },
  { label: "Karyawan Tetap", value: "94", helper: "PKWTT" },
  { label: "Kontrak & Magang", value: "34", helper: "PKWT & Internship" },
] as const;

const EMPLOYEE_ITEMS = [
  {
    id: "emp-1",
    nip: "EXM-2024-0101",
    name: "Alya Putri Rahma",
    role: "HR Manager",
    department: "People Operations",
    branch: "Kantor Pusat",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-2",
    nip: "EXM-2024-0108",
    name: "Budi Santoso",
    role: "Payroll Specialist",
    department: "Finance & Payroll",
    branch: "Kantor Pusat",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-3",
    nip: "EXM-2025-0214",
    name: "Citra Lestari",
    role: "Operations Supervisor",
    department: "Operasional",
    branch: "Cabang Bandung",
    status: "Cuti",
    colorPalette: "orange",
  },
  {
    id: "emp-4",
    nip: "EXM-2026-0302",
    name: "Dimas Saputra",
    role: "Software Engineer",
    department: "Teknologi",
    branch: "Kantor Pusat",
    status: "Masa Percobaan",
    colorPalette: "blue",
  },
];

export const Route = createFileRoute("/hr/employees/")({
  component: RouteComponent,
});

function RouteComponent() {
  // Hooks
  const navigate = useNavigate();

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Derived Values
  const itemActions = useMemo<
    DataViewItemActionsGenerator<(typeof EMPLOYEE_ITEMS)[number]>[]
  >(
    () => [
      {
        key: "view",
        label: "Detail",
        icon: EyeIcon,
        onClick: (row) => {
          void navigate({
            to: "/hr/employees/$employeeId",
            params: { employeeId: row.id },
          });
        },
      },
      {
        key: "edit",
        label: "Edit",
        icon: PencilSimpleIcon,
        showInRow: false,
        onClick: (row) => {
          toast.info(`Mengedit ${row.name} (demo)`);
        },
      },
    ],
    [navigate],
  );

  // Derived Values
  const columns = useMemo<
    DataViewTableColumn<(typeof EMPLOYEE_ITEMS)[number]>[]
  >(
    () => [
      {
        key: "employee",
        th: "Karyawan",
        accessor: "name",
        sortable: true,
        width: "minmax(240px, 1fr)",
        cell: (row) => (
          <HStack gap={3} align={"center"}>
            <Avatar
              name={row.name}
              size={"sm"}
              colorPalette={colorPalette}
              flexShrink={0}
            />

            <VStack>
              <P fontWeight={"medium"}>{row.name}</P>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {row.nip}
              </P>
            </VStack>
          </HStack>
        ),
      },
      {
        key: "role",
        th: "Jabatan",
        accessor: "role",
        sortable: true,
        width: "190px",
      },
      {
        key: "department",
        th: "Divisi / Unit",
        accessor: "department",
        sortable: true,
        width: "170px",
      },
      {
        key: "branch",
        th: "Cabang",
        accessor: "branch",
        sortable: true,
        width: "150px",
      },
      {
        key: "status",
        th: "Status",
        accessor: "status",
        sortable: true,
        align: "start",
        width: "150px",
        cell: (row) => (
          <Badge variant={"subtle"} colorPalette={row.colorPalette}>
            {row.status}
          </Badge>
        ),
      },
    ],
    [colorPalette],
  );

  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Direktori Karyawan"}
          description={
            "Kelola data induk, jabatan, divisi, dan status kepegawaian."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />

              {"Tambah Karyawan"}
            </Button>
          }
        />

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {EMPLOYEE_STATS.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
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

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={EMPLOYEE_ITEMS}
            columns={columns}
            itemActions={itemActions}
            withStickyMenu={true}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={EMPLOYEE_ITEMS.length}
            totalData={EMPLOYEE_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
