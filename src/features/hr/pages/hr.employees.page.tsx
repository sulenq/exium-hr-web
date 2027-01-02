// src/features/hr/pages/hr.employees.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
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
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type {
  DataViewTableColumn,
  DataViewTableSortConfig,
  DataViewTableSortDirection,
} from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { EmployeeEditModal } from "@/features/hr/components/employee-edit.modal";
import { EmployeeCreateModal } from "@/features/hr/components/employee.create.modal";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { useMasterBranchesQuery } from "@/features/hr/hooks/master/use-master-branches.query";
import { useMasterDepartmentsQuery } from "@/features/hr/hooks/master/use-master-departments.query";
import {
  useCreateEmployeeMutation,
  useEmployeesQuery,
} from "@/features/hr/hooks/use-employees.query";
import type {
  EmployeeRecord,
  EmployeeStatus,
} from "@/features/hr/types/employees.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatSummaryGrid } from "@/features/shared/components/stat-summary-grid";
import { DUMMY_EMPLOYEE_STATS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { t } from "@/shared/libs/i18n";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  ArrowCounterClockwiseIcon,
  EyeIcon,
  PencilSimpleIcon,
  PlusIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const SORT_FIELD_MAP: Record<string, string> = {
  employee: "name",
  role: "role",
  department: "department",
  branch: "branch",
  status: "status",
};

function getEmployeeColumns(): DataViewTableColumn<EmployeeRecord>[] {
  return [
    {
      key: "employee",
      th: t["hr.employees.columns.employee"](),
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
      th: t["hr.employees.columns.role"](),
      accessor: "role",
      sortable: true,
      width: "190px",
    },
    {
      key: "department",
      th: t["hr.employees.columns.department"](),
      accessor: "department",
      sortable: true,
      width: "170px",
    },
    {
      key: "branch",
      th: t["hr.employees.columns.branch"](),
      accessor: "branch",
      sortable: true,
      width: "150px",
    },
    {
      key: "status",
      th: t["hr.employees.columns.status"](),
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
}

export function HrEmployeesPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [sortBy, setSortBy] = useState<string | undefined>(undefined);
  const [sortDir, setSortDir] = useState<
    DataViewTableSortDirection | undefined
  >(undefined);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // Hooks
  const { open: openPanel } = useContextPanelDisclosure({
    panelKey: "employee",
  });
  const { data: departmentsData, isLoading: isDepartmentsLoading } =
    useMasterDepartmentsQuery({ page: 1, pageSize: 100 });
  const { data: branchesData, isLoading: isBranchesLoading } =
    useMasterBranchesQuery({ page: 1, pageSize: 100 });
  const { data, isLoading, isFetching } = useEmployeesQuery({
    page,
    pageSize,
    search,
    status: (status || undefined) as EmployeeStatus | undefined,
    departmentId: departmentId || undefined,
    branchId: branchId || undefined,
    sortBy,
    sortDir,
  });
  const createMutation = useCreateEmployeeMutation();

  // Derived Values
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;
  const hasActiveFilter = Boolean(
    search.trim() || status || departmentId || branchId,
  );
  const isEmpty = !isLoading && isEmptyArray(items);

  const statusOptions = [
    {
      value: "active",
      label: t["hr.employees.filters.status.active"](),
    },
    {
      value: "probation",
      label: t["hr.employees.filters.status.probation"](),
    },
    {
      value: "on_leave",
      label: t["hr.employees.filters.status.on_leave"](),
    },
    {
      value: "inactive",
      label: t["hr.employees.filters.status.inactive"](),
    },
  ];

  const departmentOptions = useMemo(
    () =>
      (departmentsData?.items ?? []).map((item) => ({
        value: item.id,
        label: item.name,
      })),
    [departmentsData],
  );

  const branchOptions = useMemo(
    () =>
      (branchesData?.items ?? []).map((item) => ({
        value: item.id,
        label: item.name,
      })),
    [branchesData],
  );

  // Handlers
  const handleResetFilters = () => {
    setSearch("");
    setStatus("");
    setDepartmentId("");
    setBranchId("");
    setPage(1);
  };

  const handleSortChange = (sort: DataViewTableSortConfig) => {
    const nextSortBy = sort.columnKey
      ? SORT_FIELD_MAP[sort.columnKey]
      : undefined;
    setSortBy(nextSortBy);
    setSortDir(nextSortBy ? sort.direction : undefined);
    setPage(1);
  };

  const dataList = useMemo(
    () => ({
      columns: getEmployeeColumns(),
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "view",
          label: t["hr.employees.actions.view"](),
          icon: EyeIcon,
          onClick: (row: EmployeeRecord) => {
            openPanel(row.id);
          },
        },
        {
          key: "edit",
          label: t["hr.employees.actions.edit"](),
          icon: PencilSimpleIcon,
          modal: {
            triggerComponent: (row: EmployeeRecord) => (
              <EmployeeEditModal
                modalKey={`hr-employee-edit-${row.id}`}
                employee={row}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeRecord>[],
    }),
    [items, openPanel],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={t["hr.employees.title"]()}
        description={t["hr.employees.description"]()}
        actions={
          <EmployeeCreateModal
            modalKey={"hr-employee-create"}
            isSubmitting={createMutation.isPending}
            onSubmitCreate={async (v) => {
              await createMutation.mutateAsync({
                nip: v.nip,
                nik: v.nik || undefined,
                name: v.name,
                avatarUrl: v.avatarUrl || undefined,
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
              toast.success(t["hr.employees.created_toast"]({ name: v.name }));
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />

              {t["hr.employees.actions.add"]()}
            </Button>
          </EmployeeCreateModal>
        }
      />

      <VStack flex={1} gap={4}>
        <StatSummaryGrid items={DUMMY_EMPLOYEE_STATS} />

        <VStack
          flex={1}
          w={"full"}
          minH={0}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          {(!isEmpty || hasActiveFilter) && (
            <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
              <SearchInput
                flex={1}
                minW={"220px"}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t["hr.employees.search_placeholder"]()}
              />

              <FocusSelectInput
                modalKey={"hr-employees-filter-status"}
                title={t["hr.employees.columns.status"]()}
                placeholder={t["hr.employees.filters.status_placeholder"]()}
                options={statusOptions}
                value={status}
                floatingLabel={false}
                w={"160px"}
                flexShrink={0}
                onValueChange={(val) => {
                  setStatus(val);
                  setPage(1);
                }}
              />

              <FocusSelectInput
                modalKey={"hr-employees-filter-department"}
                title={t["hr.employees.columns.department"]()}
                placeholder={t["hr.employees.filters.department_placeholder"]()}
                options={departmentOptions}
                value={departmentId}
                isLoading={isDepartmentsLoading}
                floatingLabel={false}
                w={"180px"}
                flexShrink={0}
                onValueChange={(val) => {
                  setDepartmentId(val);
                  setPage(1);
                }}
              />

              <FocusSelectInput
                modalKey={"hr-employees-filter-branch"}
                title={t["hr.employees.columns.branch"]()}
                placeholder={t["hr.employees.filters.branch_placeholder"]()}
                options={branchOptions}
                value={branchId}
                isLoading={isBranchesLoading}
                floatingLabel={false}
                w={"180px"}
                flexShrink={0}
                onValueChange={(val) => {
                  setBranchId(val);
                  setPage(1);
                }}
              />

              {hasActiveFilter && (
                <Button
                  variant={"ghost"}
                  flexShrink={0}
                  onClick={handleResetFilters}
                >
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {t["hr.employees.actions.reset"]()}
                </Button>
              )}
            </ActionHeaderScrollContainer>
          )}

          {isLoading && (
            <VStack flex={1} minH={"260px"} p={4} w={"full"}>
              <Skeleton flex={1} minH={"260px"} w={"full"} />
            </VStack>
          )}

          {isEmpty && hasActiveFilter && (
            <Center flex={1} pos={"relative"} p={8} w={"full"}>
              <StateNoResult
                query={
                  search.trim() || t["hr.employees.filter_query_fallback"]()
                }
              >
                <Button variant={"ghost"} onClick={handleResetFilters}>
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {t["hr.employees.actions.reset_filter"]()}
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

          {isEmpty && !hasActiveFilter && (
            <Center flex={1} pos={"relative"} p={8} w={"full"}>
              <StateNoData
                title={t["hr.employees.empty.title"]()}
                description={t["hr.employees.empty.description"]()}
              >
                <EmployeeCreateModal
                  modalKey={"hr-employee-create-empty"}
                  isSubmitting={createMutation.isPending}
                  onSubmitCreate={async (v) => {
                    await createMutation.mutateAsync({
                      nip: v.nip,
                      nik: v.nik || undefined,
                      name: v.name,
                      avatarUrl: v.avatarUrl || undefined,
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
                      t["hr.employees.created_toast"]({ name: v.name }),
                    );
                  }}
                >
                  <Button primary={true}>
                    <AppIcon icon={PlusIcon} />
                    {t["hr.employees.actions.add"]()}
                  </Button>
                </EmployeeCreateModal>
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

          {!isLoading && !isEmptyArray(items) && (
            <>
              <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
                <DataViewTable.Root
                  data={dataList.data}
                  columns={dataList.columns}
                  itemActions={dataList.itemActions}
                  withStickyMenu={true}
                  onSortChange={handleSortChange}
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
    </AppContentContainer>
  );
}
