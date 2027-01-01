// src/features/hr/components/employee-select/employee-select.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { SegmentGroupInput } from "@/design-system/components/input/segment-group/segment-group-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { VScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import { EmployeeSelectFilters } from "@/features/hr/components/employee-select/employee-select.filters";
import { EmployeeSelectPreviewTrigger } from "@/features/hr/components/employee-select/employee-select.preview";
import { EmployeeSelectQuickSelect } from "@/features/hr/components/employee-select/employee-select.quick-select";
import { EmployeeSelectRow } from "@/features/hr/components/employee-select/employee-select.row";
import { EmployeeSelectTrigger } from "@/features/hr/components/employee-select/employee-select.trigger";
import { useEmployeesQuery } from "@/features/hr/hooks/use-employees.query";
import type {
  EmployeeSelectFilters as EmployeeSelectFiltersState,
  EmployeeSelectMode,
  EmployeeSelectOption,
  EmployeeSelectProps,
  EmployeeSelectQuickGroup,
  EmployeeSelectQuickGroupKind,
  EmployeeSelectTab,
} from "@/features/hr/types/employee-select.type";
import {
  EMPTY_EMPLOYEE_FILTERS,
  buildFacetOptions,
  buildQuickSelectGroups,
  countActiveEmployeeFilters,
  filterEmployees,
  hasActiveEmployeeFilters,
  isEveryIdSelected,
  mapEmployeeRecordsToOptions,
  toggleBulkIds,
} from "@/features/hr/utils/employee-select.utils";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  ArrowCounterClockwiseIcon,
  CheckSquareOffsetIcon,
} from "@phosphor-icons/react";
import type React from "react";
import { useId, useMemo, useRef, useState } from "react";

const SKELETON_ROW_COUNT = 6;
const EMPTY_STRING_ARRAY: string[] = [];

function normalizeInitialFilters(
  defaultFilters?: Partial<EmployeeSelectFiltersState>,
): EmployeeSelectFiltersState {
  return {
    department: defaultFilters?.department ?? "",
    role: defaultFilters?.role ?? "",
    branch: defaultFilters?.branch ?? "",
    status: defaultFilters?.status ?? "",
  };
}

/**
 * Advanced reusable employee picker with always-visible multi-facet filtering,
 * quick-select by unit kerja / jabatan / cabang / status, select-all filtered action,
 * selected review tab, and click-origin Modal animation.
 */
export const EmployeeSelect = (props: EmployeeSelectProps) => {
  // Props
  const {
    modalKey,
    mode,
    multiple,
    title,
    placeholder = "Pilih karyawan...",
    options: optionsProp,
    disabled = false,
    clearable = true,
    showQuickSelect = true,
    showStatusFilter = true,
    defaultFilters,
    maxSelection,
    size = "md",
    variant = "outline",
    w = "full",
    isLoading: isLoadingProp,
    isError: isErrorProp,
    onRetry: onRetryProp,
    emptyTitle,
    emptyDescription,
    floatingLabel = true,
    children,
  } = props;

  // Derived Value Mode
  const isMultiple = multiple !== undefined ? multiple : mode !== "single";
  const isSingle = !isMultiple;
  const resolvedMode: EmployeeSelectMode = isMultiple ? "multiple" : "single";
  const resolvedTitle = title ?? "Pilih Karyawan";

  // Controlled / Uncontrolled Normalization
  const isControlled = props.value !== undefined;
  const controlledIds = useMemo<string[]>(() => {
    if (!isControlled) return EMPTY_STRING_ARRAY;
    if (isSingle) {
      return typeof props.value === "string" && props.value
        ? [props.value]
        : EMPTY_STRING_ARRAY;
    }
    return Array.isArray(props.value) ? props.value : EMPTY_STRING_ARRAY;
  }, [isControlled, isSingle, props.value]);

  const initialDefaultIds = useMemo<string[]>(() => {
    if (props.defaultValue === undefined) return EMPTY_STRING_ARRAY;
    if (isSingle) {
      return typeof props.defaultValue === "string" && props.defaultValue
        ? [props.defaultValue]
        : EMPTY_STRING_ARRAY;
    }
    return Array.isArray(props.defaultValue)
      ? props.defaultValue
      : EMPTY_STRING_ARRAY;
  }, [isSingle, props.defaultValue]);

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Hooks
  const autoModalId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const disclosure = usePopDisclosure({
    modalKey: modalKey || `employee-select-${autoModalId}`,
  });
  const { modalKey: effectiveModalKey, isOpen, open, close } = disclosure;

  const employeesQuery = useEmployeesQuery(
    { page: 1, pageSize: 200 },
    { enabled: optionsProp === undefined },
  );

  // Refs
  const listboxRef = useRef<HTMLDivElement>(null);

  // States
  const [internalIds, setInternalIds] = useState<string[]>(initialDefaultIds);
  const [draftIds, setDraftIds] = useState<string[]>(initialDefaultIds);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filters, setFilters] = useState<EmployeeSelectFiltersState>(() =>
    normalizeInitialFilters(defaultFilters),
  );
  const [activeTab, setActiveTab] = useState<EmployeeSelectTab>("all");
  const [quickGroupKind, setQuickGroupKind] =
    useState<EmployeeSelectQuickGroupKind>("department");
  const [prevIsOpen, setPrevIsOpen] = useState<boolean>(isOpen);

  // Derived Committed Value
  const committedIds = isControlled ? controlledIds : internalIds;

  // Sync draft state when modal transitions closed -> open (no useEffect setState)
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setDraftIds(committedIds);
      setSearchQuery("");
      setActiveTab("all");
      setFilters(normalizeInitialFilters(defaultFilters));
    }
  }

  // Derived Data
  const allOptions = useMemo<EmployeeSelectOption[]>(() => {
    if (optionsProp !== undefined) return optionsProp;
    const records = employeesQuery.data?.items ?? [];
    return mapEmployeeRecordsToOptions(records);
  }, [optionsProp, employeesQuery.data?.items]);

  const optionById = useMemo(() => {
    const map = new Map<string, EmployeeSelectOption>();
    for (const emp of allOptions) {
      map.set(emp.id, emp);
    }
    return map;
  }, [allOptions]);

  const committedSelectedOptions = useMemo(
    () =>
      committedIds
        .map((id) => optionById.get(id))
        .filter((item): item is EmployeeSelectOption => Boolean(item)),
    [committedIds, optionById],
  );

  const draftSet = useMemo(() => new Set(draftIds), [draftIds]);

  const isLoading =
    isLoadingProp ?? (optionsProp === undefined && employeesQuery.isLoading);
  const isError =
    isErrorProp ?? (optionsProp === undefined && employeesQuery.isError);
  const onRetry = onRetryProp ?? (() => void employeesQuery.refetch());

  const departmentFacets = useMemo(
    () =>
      buildFacetOptions(
        allOptions,
        (emp) => emp.department,
        (emp) => emp.department,
        draftSet,
      ),
    [allOptions, draftSet],
  );
  const roleFacets = useMemo(
    () =>
      buildFacetOptions(
        allOptions,
        (emp) => emp.role,
        (emp) => emp.role,
        draftSet,
      ),
    [allOptions, draftSet],
  );
  const branchFacets = useMemo(
    () =>
      buildFacetOptions(
        allOptions,
        (emp) => emp.branch,
        (emp) => emp.branch,
        draftSet,
      ),
    [allOptions, draftSet],
  );
  const statusFacets = useMemo(
    () =>
      buildFacetOptions(
        allOptions,
        (emp) => emp.status,
        (emp) => emp.statusLabel,
        draftSet,
      ),
    [allOptions, draftSet],
  );

  const quickGroups = useMemo(
    () => buildQuickSelectGroups(allOptions, quickGroupKind, draftSet),
    [allOptions, quickGroupKind, draftSet],
  );

  const filteredEmployees = useMemo(
    () =>
      filterEmployees(allOptions, searchQuery, filters, draftSet, activeTab),
    [allOptions, searchQuery, filters, draftSet, activeTab],
  );

  const filteredIds = useMemo(
    () => filteredEmployees.map((emp) => emp.id),
    [filteredEmployees],
  );

  const activeFilterCount = countActiveEmployeeFilters(filters);
  const hasFilters = hasActiveEmployeeFilters(filters);
  const hasSearchOrFilters = Boolean(searchQuery.trim()) || hasFilters;
  const isAllFilteredSelected = isEveryIdSelected(filteredIds, draftSet);
  const isMaxReached =
    !isSingle && maxSelection !== undefined && draftIds.length >= maxSelection;

  const tabOptions = useMemo(
    () => [
      { value: "all", label: `Semua (${allOptions.length})` },
      { value: "selected", label: `Terpilih (${draftIds.length})` },
    ],
    [allOptions.length, draftIds.length],
  );

  const selectAllLabel = isAllFilteredSelected
    ? hasSearchOrFilters
      ? `Batal pilih hasil (${filteredEmployees.length})`
      : `Batal pilih semua (${filteredEmployees.length})`
    : hasSearchOrFilters
      ? `Pilih semua hasil (${filteredEmployees.length})`
      : `Pilih semua (${filteredEmployees.length})`;

  // Handlers
  const emitValue = (nextIds: string[]) => {
    if (!isControlled) {
      setInternalIds(nextIds);
    }

    const nextOptions = nextIds
      .map((id) => optionById.get(id))
      .filter((item): item is EmployeeSelectOption => Boolean(item));

    if (isSingle) {
      const singleId = nextIds[0] ?? "";
      (
        props.onValueChange as
          ((value: string, option?: EmployeeSelectOption) => void) | undefined
      )?.(singleId, nextOptions[0]);
      return;
    }

    (
      props.onValueChange as
        ((value: string[], options: EmployeeSelectOption[]) => void) | undefined
    )?.(nextIds, nextOptions);
  };

  const handleClearTrigger = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    emitValue([]);
  };

  const handleRowSelect = (employee: EmployeeSelectOption) => {
    if (isSingle) {
      emitValue([employee.id]);
      close();
      return;
    }

    if (draftSet.has(employee.id)) {
      setDraftIds((prev) => prev.filter((id) => id !== employee.id));
      return;
    }

    if (maxSelection !== undefined && draftIds.length >= maxSelection) {
      toast.warning(`Maksimal ${maxSelection} karyawan dapat dipilih.`);
      return;
    }

    setDraftIds((prev) => [...prev, employee.id]);
  };

  const handleToggleQuickGroup = (group: EmployeeSelectQuickGroup) => {
    const result = toggleBulkIds(draftIds, group.employeeIds, maxSelection);
    setDraftIds(result.nextIds);
    if (result.hitLimit && maxSelection !== undefined) {
      toast.warning(
        `Batas maksimal ${maxSelection} karyawan tercapai (${result.addedCount} ditambahkan).`,
      );
    }
  };

  const handleToggleSelectFiltered = () => {
    const result = toggleBulkIds(draftIds, filteredIds, maxSelection);
    setDraftIds(result.nextIds);
    if (result.hitLimit && maxSelection !== undefined) {
      toast.warning(
        `Batas maksimal ${maxSelection} karyawan tercapai (${result.addedCount} ditambahkan).`,
      );
    }
  };

  const handleFilterChange = (
    key: keyof EmployeeSelectFiltersState,
    value: string,
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setFilters(EMPTY_EMPLOYEE_FILTERS);
  };

  const handleConfirm = () => {
    emitValue(draftIds);
    close();
  };

  const handleSingleClear = () => {
    emitValue([]);
    close();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    const firstOption =
      listboxRef.current?.querySelector<HTMLButtonElement>('[role="option"]');
    firstOption?.focus();
  };

  // Trigger Rendering
  const triggerNode =
    typeof children === "function"
      ? children({
          selected: committedSelectedOptions,
          count: committedSelectedOptions.length,
          placeholder,
          disabled,
          clearable,
          isOpen,
          handleClear: handleClearTrigger,
        })
      : (children ?? (
          <EmployeeSelectTrigger
            selected={committedSelectedOptions}
            mode={resolvedMode}
            placeholder={placeholder}
            disabled={disabled}
            clearable={clearable}
            isLoading={isLoading}
            size={size}
            variant={variant}
            w={w}
            floatingLabel={floatingLabel}
            onClear={handleClearTrigger}
          />
        ));

  const emptyQueryLabel = searchQuery.trim() || "filter saat ini";
  const selectionSummaryText = maxSelection
    ? `${draftIds.length} / ${maxSelection} dipilih`
    : `${draftIds.length} karyawan dipilih`;

  const showPreviewAction =
    !children && !isSingle && !isEmptyArray(committedSelectedOptions);

  const modalTrigger = (
    <Modal.Trigger asChild={true} disabled={disabled}>
      {triggerNode}
    </Modal.Trigger>
  );

  const modalRoot = (
    <Modal.Root
      modalKey={effectiveModalKey}
      opened={isOpen}
      open={open}
      close={close}
      size={"2xl"}
    >
      {modalTrigger}

      <Modal.Content maxH={{ base: "90dvh", md: "84vh" }}>
        <Modal.Header>
          <Modal.Title>{resolvedTitle}</Modal.Title>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body p={0} overflow={"hidden"}>
          <VStack flex={1} minH={0} h={"full"} overflow={"hidden"}>
            {/* Pinned Search, Always-Visible Filters & Quick Select */}
            <VStack gap={3} px={4} pt={1} pb={3} w={"full"} flexShrink={0}>
              <VStack gap={2} w={"full"}>
                <HStack gap={2} align={"center"} w={"full"}>
                  <SearchInput
                    value={searchQuery}
                    onValueChange={setSearchQuery}
                    placeholder={"Cari nama, NIP, jabatan, unit, cabang..."}
                    debounceMs={120}
                    w={"full"}
                    onKeyDown={handleSearchKeyDown}
                  />

                  {hasSearchOrFilters && (
                    <Button
                      variant={"ghost"}
                      flexShrink={0}
                      onClick={handleResetFilters}
                    >
                      <AppIcon icon={ArrowCounterClockwiseIcon} />
                      {activeFilterCount > 0
                        ? `Reset (${activeFilterCount})`
                        : "Reset"}
                    </Button>
                  )}
                </HStack>

                <EmployeeSelectFilters
                  parentModalKey={effectiveModalKey}
                  filters={filters}
                  departmentFacets={departmentFacets}
                  roleFacets={roleFacets}
                  branchFacets={branchFacets}
                  statusFacets={statusFacets}
                  showStatusFilter={showStatusFilter}
                  onFilterChange={handleFilterChange}
                />
              </VStack>

              {!isSingle &&
                showQuickSelect &&
                !isLoading &&
                !isError &&
                !isEmptyArray(allOptions) && (
                  <EmployeeSelectQuickSelect
                    kind={quickGroupKind}
                    groups={quickGroups}
                    showStatusFilter={showStatusFilter}
                    onKindChange={setQuickGroupKind}
                    onToggleGroup={handleToggleQuickGroup}
                    maxSelection={maxSelection}
                    currentCount={draftIds.length}
                  />
                )}

              {!isSingle && !isLoading && !isError && (
                <HStack
                  justify={"space-between"}
                  align={"center"}
                  gap={2}
                  flexWrap={"wrap"}
                  w={"full"}
                >
                  <SegmentGroupInput
                    options={tabOptions}
                    value={activeTab}
                    onValueChange={(details) => {
                      if (
                        details.value === "all" ||
                        details.value === "selected"
                      ) {
                        setActiveTab(details.value);
                      }
                    }}
                  />

                  {!isEmptyArray(filteredEmployees) && (
                    <Button
                      variant={isAllFilteredSelected ? "outline" : "subtle"}
                      colorPalette={
                        isAllFilteredSelected ? "neutral" : themeColorPalette
                      }
                      onClick={handleToggleSelectFiltered}
                    >
                      <AppIcon icon={CheckSquareOffsetIcon} />
                      {selectAllLabel}
                    </Button>
                  )}
                </HStack>
              )}

              {isSingle &&
                !isLoading &&
                !isError &&
                !isEmptyArray(allOptions) && (
                  <HStack justify={"space-between"} align={"center"} w={"full"}>
                    <P fontSize={"sm"} color={"fg.subtle"}>
                      {`Menampilkan ${filteredEmployees.length} dari ${allOptions.length} karyawan`}
                    </P>
                  </HStack>
                )}
            </VStack>

            {/* Scrollable Employee List (px={2} + row px={2} aligns avatar at 16px) */}
            <VScrollContainer flex={1} minH={"220px"} px={2} pb={4} w={"full"}>
              {isLoading && (
                <VStack gap={2} px={2} w={"full"}>
                  {Array.from({ length: SKELETON_ROW_COUNT }).map(
                    (_, index) => (
                      <Skeleton
                        key={`emp-skeleton-${index + 1}`}
                        w={"full"}
                        h={"56px"}
                      />
                    ),
                  )}
                </VStack>
              )}

              {!isLoading && isError && (
                <StateRetry
                  onRetry={onRetry}
                  title={"Gagal memuat data karyawan"}
                  description={"Silakan coba muat ulang daftar karyawan."}
                />
              )}

              {!isLoading && !isError && isEmptyArray(allOptions) && (
                <StateNoData
                  title={emptyTitle ?? "Belum ada data karyawan"}
                  description={emptyDescription}
                />
              )}

              {!isLoading &&
                !isError &&
                !isEmptyArray(allOptions) &&
                isEmptyArray(filteredEmployees) && (
                  <StateNoResult
                    title={
                      activeTab === "selected" && isEmptyArray(draftIds)
                        ? "Belum ada karyawan dipilih"
                        : "Tidak ada karyawan yang cocok"
                    }
                    query={
                      activeTab === "selected" && isEmptyArray(draftIds)
                        ? "Pilih dari tab Semua atau gunakan Pilih cepat"
                        : hasSearchOrFilters
                          ? emptyQueryLabel
                          : "..."
                    }
                  >
                    {hasSearchOrFilters && (
                      <Button variant={"subtle"} onClick={handleResetFilters}>
                        Reset filter
                      </Button>
                    )}

                    {activeTab === "selected" && isEmptyArray(draftIds) && (
                      <Button
                        variant={"subtle"}
                        onClick={() => setActiveTab("all")}
                      >
                        Lihat semua karyawan
                      </Button>
                    )}
                  </StateNoResult>
                )}

              {!isLoading && !isError && !isEmptyArray(filteredEmployees) && (
                <VStack
                  ref={listboxRef}
                  role={"listbox"}
                  aria-label={resolvedTitle}
                  aria-multiselectable={!isSingle}
                  gap={1}
                  w={"full"}
                >
                  {filteredEmployees.map((employee) => (
                    <EmployeeSelectRow
                      key={employee.id}
                      employee={employee}
                      mode={resolvedMode}
                      isSelected={draftSet.has(employee.id)}
                      disabled={isMaxReached}
                      onSelect={handleRowSelect}
                    />
                  ))}
                </VStack>
              )}
            </VScrollContainer>
          </VStack>
        </Modal.Body>

        <Modal.Footer>
          {isSingle && (
            <HStack
              gap={2}
              justify={"space-between"}
              align={"center"}
              w={"full"}
            >
              {clearable && !isEmptyArray(committedIds) && (
                <Button variant={"ghost"} onClick={handleSingleClear}>
                  Bersihkan
                </Button>
              )}

              <Button variant={"subtle"} ml={"auto"} onClick={close}>
                Tutup
              </Button>
            </HStack>
          )}

          {!isSingle && (
            <HStack
              gap={3}
              justify={"space-between"}
              align={"center"}
              flexWrap={"wrap"}
              w={"full"}
            >
              <HStack gap={2} align={"center"}>
                <P fontWeight={"medium"}>{selectionSummaryText}</P>

                {!isEmptyArray(draftIds) && (
                  <Button variant={"ghost"} onClick={() => setDraftIds([])}>
                    Bersihkan
                  </Button>
                )}
              </HStack>

              <HStack gap={2} align={"center"}>
                <Button variant={"subtle"} onClick={close}>
                  Batal
                </Button>

                <Button primary={true} onClick={handleConfirm}>
                  Terapkan
                  {!isEmptyArray(draftIds) && ` (${draftIds.length})`}
                </Button>
              </HStack>
            </HStack>
          )}
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );

  if (showPreviewAction) {
    return (
      <HStack gap={2} align={"center"} w={w} minW={0}>
        <VStack flex={1} minW={0}>
          {modalRoot}
        </VStack>

        <EmployeeSelectPreviewTrigger
          modalKey={`${effectiveModalKey}.preview`}
          selected={committedSelectedOptions}
          size={size}
          floatingLabel={floatingLabel}
        />
      </HStack>
    );
  }

  return modalRoot;
};
