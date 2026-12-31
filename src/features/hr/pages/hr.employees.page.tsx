// src/features/hr/pages/hr.employees.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { useContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import type { ContextPanelRestoreEntry } from "@/design-system/components/overlay/context-panel/context-panel.type";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import {
  HrEmployeeDetailContextPanel,
  HrEmployeeDetailSubmenuContextPanel,
} from "@/features/hr/components/hr.employee-detail.context-panel";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import {
  useCreateEmployeeMutation,
  useEmployeesQuery,
  useUpdateEmployeeMutation,
} from "@/features/hr/hooks/use-employees.query";
import type {
  EmployeeRecord,
  EmployeeStatus,
} from "@/features/hr/types/employees.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { DUMMY_EMPLOYEE_STATS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { EyeIcon, PencilSimpleIcon, PlusIcon } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";

const EMPLOYEE_FIELDS: MasterFormFieldDef[] = [
  { name: "nip", label: "NIP", type: "text", placeholder: "EXM-2026-0401" },
  { name: "name", label: "Nama Lengkap", type: "text" },
  { name: "role", label: "Jabatan", type: "text" },
  { name: "department", label: "Divisi / Unit", type: "text" },
  { name: "branch", label: "Cabang / Site", type: "text" },
  { name: "email", label: "Email", type: "text", optional: true },
  { name: "phone", label: "Telepon", type: "text", optional: true },
  {
    name: "lastEducationInstitution",
    label: "Tempat Pendidikan Terakhir",
    type: "text",
    optional: true,
    placeholder: "Universitas Dian Nuswantoro",
  },
  {
    name: "lastEducationMajor",
    label: "Jurusan Pendidikan Terakhir",
    type: "text",
    optional: true,
    placeholder: "Teknik Informatika",
  },
  {
    name: "status",
    label: "Status Karyawan",
    type: "select",
    defaultValue: "active",
    options: [
      { value: "active", label: "Aktif" },
      { value: "probation", label: "Masa Percobaan" },
      { value: "on_leave", label: "Cuti" },
      { value: "inactive", label: "Nonaktif" },
    ],
  },
];

export function HrEmployeesPage() {
  // Contexts
  const { restore } = useContextPanel();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<EmployeeRecord | null>(null);

  // Hooks — URL-driven side panel (`?panel=employee.<id>` / `?panel=employee.<id>.<section>`)
  const {
    segments: panelSegments,
    open: openPanel,
    push: pushPanel,
    back: backPanel,
    close: closePanel,
  } = useContextPanelDisclosure({ panelKey: "employee" });
  const employeeId = panelSegments[0];
  const sectionKey = panelSegments[1];

  const createModal = usePopDisclosure({ modalKey: "hr-employee-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-employee-edit" });
  const { open: openEditModal } = editModal;
  const { data, isLoading, isFetching } = useEmployeesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateEmployeeMutation();
  const updateMutation = useUpdateEmployeeMutation();

  // Refs
  const wasSyncedRef = useRef(false);

  // Stores
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Derived Values
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  // Effects — keep ContextPanel stack synced with `?panel` URL state (preserves scrollTop via entry keys)
  useEffect(() => {
    if (!employeeId) {
      if (wasSyncedRef.current) {
        wasSyncedRef.current = false;
        restore([]);
      }
      return;
    }

    const employee = items.find((item) => item.id === employeeId);
    if (!employee) {
      if (wasSyncedRef.current) {
        wasSyncedRef.current = false;
        restore([]);
      }
      return;
    }

    const summary = {
      id: employee.id,
      nip: employee.nip,
      name: employee.name,
      role: employee.role,
      department: employee.department,
      branch: employee.branch,
      status: employee.statusLabel,
      colorPalette: employee.colorPalette,
    };

    const entries: ContextPanelRestoreEntry[] = [
      {
        key: employee.id,
        content: (
          <HrEmployeeDetailContextPanel
            employee={summary}
            onSelectMenu={(menuKey) => {
              pushPanel(menuKey);
            }}
            onEdit={() => {
              setEditing(employee);
              openEditModal();
            }}
          />
        ),
        options: { maxW: "440px" },
      },
    ];

    if (sectionKey) {
      const menu = EMPLOYEE_SUBMENUS.find((item) => item.key === sectionKey);
      if (menu) {
        entries.push({
          key: `${employee.id}.${menu.key}`,
          content:
            menu.key === "profile" ? (
              <HrEmployeeDetailProfileContextPanel employee={summary} />
            ) : (
              <HrEmployeeDetailSubmenuContextPanel
                employee={summary}
                menu={menu}
              />
            ),
          options: { maxW: "440px" },
        });
      }
    }

    wasSyncedRef.current = true;
    restore(entries, { onBack: backPanel, onClose: closePanel });
  }, [
    employeeId,
    sectionKey,
    items,
    restore,
    pushPanel,
    backPanel,
    closePanel,
    openEditModal,
  ]);

  // Derived Values — Single useMemo for DataViewTable
  const columns = useMemo<DataViewTableColumn<EmployeeRecord>[]>(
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
        accessor: "statusLabel",
        sortable: true,
        align: "start",
        width: "150px",
        cell: (row) => (
          <Badge variant={"subtle"} colorPalette={row.colorPalette}>
            {row.statusLabel}
          </Badge>
        ),
      },
    ],
    [colorPalette],
  );

  const dataList = useMemo(
    () => ({
      columns,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "view",
          label: "Detail",
          icon: EyeIcon,
          onClick: (row: EmployeeRecord) => {
            openPanel(row.id);
          },
        },
        {
          key: "edit",
          label: "Edit",
          icon: PencilSimpleIcon,
          showInRow: false,
          onClick: (row: EmployeeRecord) => {
            setEditing(row);
            openEditModal();
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeRecord>[],
    }),
    [columns, items, openPanel, openEditModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Direktori Karyawan"}
        description={
          "Kelola data induk, jabatan, divisi, dan status kepegawaian."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />

            {"Tambah Karyawan"}
          </Button>
        }
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_EMPLOYEE_STATS.map((item) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              helper={item.helper}
            />
          ))}
        </SimpleGrid>

        <MasterTableShell
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          searchPlaceholder={"Cari nama, NIP, jabatan, atau cabang..."}
          isLoading={isLoading}
          isFetching={isFetching}
          page={page}
          pageSize={pageSize}
          currentDataLength={items.length}
          totalData={pagination?.totalItems ?? items.length}
          totalPage={pagination?.totalPages ?? 1}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          emptyTitle={"Belum ada data karyawan"}
          emptyDescription={
            "Tambahkan karyawan pertama untuk mulai mengelola direktori, jadwal, dan penggajian."
          }
          emptyActionLabel={"Tambah Karyawan"}
          onEmptyAction={() => createModal.open()}
        >
          <DataViewTable.Root
            data={dataList.data}
            columns={dataList.columns}
            itemActions={dataList.itemActions}
            withStickyMenu={true}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
        </MasterTableShell>
      </VStack>

      <MasterFormModal
        modalKey={"hr-employee-create"}
        title={"Tambah Karyawan"}
        fields={EMPLOYEE_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            nip: String(v.nip),
            name: String(v.name),
            role: String(v.role),
            department: String(v.department),
            branch: String(v.branch),
            email: String(v.email || ""),
            phone: String(v.phone || ""),
            lastEducationInstitution: String(v.lastEducationInstitution || ""),
            lastEducationMajor: String(v.lastEducationMajor || ""),
            status: String(v.status) as EmployeeStatus,
          });
          toast.success("Karyawan baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-employee-edit"}
        title={"Edit Karyawan"}
        fields={EMPLOYEE_FIELDS}
        initialValues={
          editing
            ? {
                nip: editing.nip,
                name: editing.name,
                role: editing.role,
                department: editing.department,
                branch: editing.branch,
                email: editing.email,
                phone: editing.phone,
                lastEducationInstitution: editing.lastEducationInstitution,
                lastEducationMajor: editing.lastEducationMajor,
                status: editing.status,
              }
            : undefined
        }
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              nip: String(v.nip),
              name: String(v.name),
              role: String(v.role),
              department: String(v.department),
              branch: String(v.branch),
              email: String(v.email || ""),
              phone: String(v.phone || ""),
              lastEducationInstitution: String(
                v.lastEducationInstitution || "",
              ),
              lastEducationMajor: String(v.lastEducationMajor || ""),
              status: String(v.status) as EmployeeStatus,
            },
          });
          toast.success(`Data ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
