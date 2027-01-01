// src/features/hr/pages/hr.employees.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { EmployeeOnboardingModal } from "@/features/hr/components/employee-onboarding.modal";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { EMPLOYEE_FORM_FIELDS } from "@/features/hr/constants/hr-employee-form-fields.constant";
import {
  useCreateEmployeeMutation,
  useEmployeesQuery,
  useUpdateEmployeeMutation,
} from "@/features/hr/hooks/use-employees.query";
import type {
  EmployeeRecord,
  EmployeeStatus,
} from "@/features/hr/types/employees.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { DUMMY_EMPLOYEE_STATS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import {
  EyeIcon,
  PencilSimpleIcon,
  PlusIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<EmployeeRecord>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "name",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell
        employeeId={row.id}
        name={row.name}
        subtitle={row.nip}
      />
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
];

export function HrEmployeesPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<EmployeeRecord | null>(null);

  // Hooks
  const { open: openPanel } = useContextPanelDisclosure({
    panelKey: "employee",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-employee-edit" });
  const { open: openEditModal } = editModal;
  const { data, isLoading, isFetching } = useEmployeesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateEmployeeMutation();
  const updateMutation = useUpdateEmployeeMutation();

  // Derived Values
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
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
          onClick: (row: EmployeeRecord) => {
            setEditing(row);
            openEditModal();
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeRecord>[],
    }),
    [items, openPanel, openEditModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Direktori Karyawan"}
        description={
          "Kelola data induk, jabatan, divisi, dan status kepegawaian."
        }
        actions={
          <EmployeeOnboardingModal
            modalKey={"hr-employee-create"}
            isSubmitting={createMutation.isPending}
            onSubmitOnboarding={async (v) => {
              await createMutation.mutateAsync({
                nip: v.nip,
                name: v.name,
                role: v.role,
                department: v.department,
                branch: v.branch,
                email: v.email || undefined,
                phone: v.phone || undefined,
                joinDate: v.joinDate || undefined,
                contractEndDate: v.contractEndDate || undefined,
                lastEducationInstitution:
                  v.lastEducationInstitution || undefined,
                lastEducationMajor: v.lastEducationMajor || undefined,
                status: v.employmentStatus as EmployeeStatus,
              });
              toast.success(
                `Karyawan ${v.name} berhasil didaftarkan. Data opsional dapat dilengkapi kapan saja.`,
              );
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />

              {"Tambah Karyawan"}
            </Button>
          </EmployeeOnboardingModal>
        }
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_EMPLOYEE_STATS.map((item) => (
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
          w={"full"}
          minH={0}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          {(!(!isLoading && items.length === 0) || Boolean(search.trim())) && (
            <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
              <SearchInput
                value={search}
                onChange={(e) => {
                  ((val) => {
                    setSearch(val);
                    setPage(1);
                  })(e.target.value);
                }}
                placeholder={"Cari nama, NIP, jabatan, atau cabang..."}
              />

              {Boolean(search.trim()) && (
                <Button
                  variant={"ghost"}
                  flexShrink={0}
                  onClick={() => {
                    ((val) => {
                      setSearch(val);
                      setPage(1);
                    })("");
                    setPage(1);
                  }}
                >
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {"Reset"}
                </Button>
              )}
            </ActionHeaderScrollContainer>
          )}

          {isLoading && (
            <VStack flex={1} minH={"260px"} p={4} w={"full"}>
              <Skeleton flex={1} minH={"260px"} w={"full"} />
            </VStack>
          )}

          {!isLoading && items.length === 0 && Boolean(search.trim()) && (
            <Center flex={1} pos={"relative"} p={8} w={"full"}>
              <StateNoResult query={search.trim() || "filter"}>
                <Button
                  variant={"ghost"}
                  onClick={() => {
                    ((val) => {
                      setSearch(val);
                      setPage(1);
                    })("");
                    setPage(1);
                  }}
                >
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {"Reset Pencarian"}
                </Button>
              </StateNoResult>

              {isFetching && (
                <Box
                  pos={"absolute"}
                  inset={0}
                  bg={"bg.canvas/50"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  zIndex={2}
                >
                  <Loader size={"md"} />
                </Box>
              )}
            </Center>
          )}

          {!isLoading && items.length === 0 && !search.trim() && (
            <Center flex={1} pos={"relative"} p={8} w={"full"}>
              <StateNoData
                title={"Belum ada data karyawan"}
                description={
                  "Tambahkan karyawan pertama untuk mulai mengelola direktori, jadwal, dan penggajian."
                }
              >
                <EmployeeOnboardingModal
                  modalKey={"hr-employee-create-empty"}
                  isSubmitting={createMutation.isPending}
                  onSubmitOnboarding={async (v) => {
                    await createMutation.mutateAsync({
                      nip: v.nip,
                      name: v.name,
                      role: v.role,
                      department: v.department,
                      branch: v.branch,
                      email: v.email || undefined,
                      phone: v.phone || undefined,
                      joinDate: v.joinDate || undefined,
                      contractEndDate: v.contractEndDate || undefined,
                      lastEducationInstitution:
                        v.lastEducationInstitution || undefined,
                      lastEducationMajor: v.lastEducationMajor || undefined,
                      status: v.employmentStatus as EmployeeStatus,
                    });
                    toast.success(
                      `Karyawan ${v.name} berhasil didaftarkan. Data opsional dapat dilengkapi kapan saja.`,
                    );
                  }}
                >
                  <Button primary={true}>
                    <AppIcon icon={PlusIcon} />
                    {"Tambah Karyawan"}
                  </Button>
                </EmployeeOnboardingModal>
              </StateNoData>

              {isFetching && (
                <Box
                  pos={"absolute"}
                  inset={0}
                  bg={"bg.canvas/50"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  zIndex={2}
                >
                  <Loader size={"md"} />
                </Box>
              )}
            </Center>
          )}

          {!isLoading && items.length > 0 && (
            <>
              <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
                <DataViewTable.Root
                  data={dataList.data}
                  columns={dataList.columns}
                  itemActions={dataList.itemActions}
                  withStickyMenu={true}
                >
                  <DataViewTable.Header />
                  <DataViewTable.Body />
                </DataViewTable.Root>

                {isFetching && (
                  <Box
                    pos={"absolute"}
                    inset={0}
                    bg={"bg.canvas/50"}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    zIndex={2}
                  >
                    <Loader size={"md"} />
                  </Box>
                )}
              </VStack>

              <DataViewFooter
                page={page}
                pageSize={pageSize}
                currentDataLength={items.length}
                totalData={pagination?.totalItems ?? items.length}
                totalPage={pagination?.totalPages ?? 1}
                setPage={setPage}
                setPageSize={(nextSize) => {
                  setPageSize(nextSize);
                  setPage(1);
                }}
              />
            </>
          )}
        </VStack>
      </VStack>

      <MasterFormModal
        modalKey={"hr-employee-edit"}
        title={"Edit Karyawan"}
        fields={EMPLOYEE_FORM_FIELDS}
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
