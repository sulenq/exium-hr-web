// src/features/hr/components/employee-submenus/submenu-history.modal.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/design-system/components/data-display/data-view/data-view-page-size";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { Center } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { P } from "@/design-system/components/typography/p/p";
import type { SubmenuHistoryModalProps } from "@/features/hr/types/employee-submenus.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { useMemo, useState } from "react";

const DEFAULT_PAGE_SIZE = DEFAULT_PAGE_SIZE_OPTIONS[0];

/**
 * Full-cover Modal hosting a full DataViewTable for deep employee submenu history.
 * Triggered directly via Modal.Trigger for accurate click-origin transitions.
 */
export const SubmenuHistoryModal = <T,>(props: SubmenuHistoryModalProps<T>) => {
  // Props
  const {
    modalKey,
    title,
    subtitle,
    children,
    data,
    columns,
    itemActions = [],
    searchPlaceholder = "Cari riwayat...",
    searchAccessor,
    headerActions,
    emptyTitle = "Belum ada riwayat",
    emptyDescription = "Data riwayat akan tampil di sini setelah tercatat.",
  } = props;

  // Hooks
  const { isOpen, open, close } = usePopDisclosure({ modalKey });

  // States
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  if (isOpen && !prevIsOpen) {
    setPrevIsOpen(true);
    setSearch("");
    setPage(1);
  } else if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
  }

  // Derived Values
  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword || !searchAccessor) return data;
    return data.filter((row) =>
      searchAccessor(row).toLowerCase().includes(keyword),
    );
  }, [data, search, searchAccessor]);

  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);

  const pagedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  const dataList = useMemo(
    () => ({
      columns,
      data: pagedData,
      batchActions: [],
      itemActions,
    }),
    [columns, pagedData, itemActions],
  );

  // Handlers
  const hasSearch = Boolean(searchAccessor);
  const hasToolbar = hasSearch || Boolean(headerActions);
  const hasNoSourceData = isEmptyArray(data);
  const hasNoSearchResult = !hasNoSourceData && isEmptyArray(filteredData);

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={close}
      size={"cover"}
    >
      <Modal.Trigger asChild={true}>{children}</Modal.Trigger>

      <Modal.Content>
        <Modal.Header py={3}>
          <VStack align={"center"} gap={1} w={"full"}>
            <Modal.Title>{title}</Modal.Title>

            {subtitle && (
              <P
                fontSize={"sm"}
                fontWeight={"normal"}
                color={"fg.subtle"}
                textAlign={"center"}
              >
                {subtitle}
              </P>
            )}
          </VStack>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body
          p={0}
          display={"flex"}
          flexDir={"column"}
          minH={0}
          flex={1}
          overflow={"hidden"}
        >
          {hasToolbar && (
            <HStack px={4} pt={4} pb={2} w={"full"} flexShrink={0}>
              <ActionHeaderScrollContainer w={"full"}>
                {hasSearch && (
                  <SearchInput
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder={searchPlaceholder}
                    w={{ base: "full", md: "320px" }}
                    flexShrink={0}
                  />
                )}

                {headerActions}
              </ActionHeaderScrollContainer>
            </HStack>
          )}

          {hasNoSourceData && (
            <Center flex={1} p={6} w={"full"}>
              <StateNoData title={emptyTitle} description={emptyDescription} />
            </Center>
          )}

          {hasNoSearchResult && (
            <Center flex={1} p={6} w={"full"}>
              <StateNoResult
                title={"Tidak ada hasil"}
                description={`Tidak ditemukan data untuk "${search}".`}
              />
            </Center>
          )}

          {!hasNoSourceData && !hasNoSearchResult && (
            <VStack flex={1} minH={0} w={"full"}>
              <DataViewTable.Root
                data={dataList.data}
                columns={dataList.columns}
                itemActions={dataList.itemActions}
              >
                <DataViewTable.Header />
                <DataViewTable.Body />
              </DataViewTable.Root>

              <DataViewFooter
                page={safePage}
                pageSize={pageSize}
                currentDataLength={pagedData.length}
                totalData={totalItems}
                totalPage={totalPages}
                setPage={setPage}
                setPageSize={(nextSize) => {
                  setPageSize(nextSize);
                  setPage(1);
                }}
              />
            </VStack>
          )}
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
};
