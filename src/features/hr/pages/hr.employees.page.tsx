// src/features/hr/pages/hr.employees.page.tsx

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
import { useContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import type { ContextPanelRestoreEntry } from "@/design-system/components/overlay/context-panel/context-panel.type";
import { useContextPanelDisclosure } from "@/design-system/components/overlay/hooks/use-context-panel-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import {
  HrEmployeeDetailContextPanel,
  HrEmployeeDetailSubmenuContextPanel,
} from "@/features/hr/components/hr.employee-detail.context-panel";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import { EyeIcon, PencilSimpleIcon, PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useEffect, useMemo, useRef } from "react";
import {
  DUMMY_EMPLOYEE_STATS,
  DUMMY_EMPLOYEE_ITEMS,
} from "@/shared/constants/dummy-data/hr/employees/index.dummy";

export function HrEmployeesPage() {
  // Contexts
  const { restore } = useContextPanel();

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

  // Refs
  const wasSyncedRef = useRef(false);

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Effects — keep ContextPanel stack synced with `?panel` URL state (preserves scrollTop via entry keys)
  useEffect(() => {
    if (!employeeId) {
      if (wasSyncedRef.current) {
        wasSyncedRef.current = false;
        restore([]);
      }
      return;
    }

    const employee = DUMMY_EMPLOYEE_ITEMS.find(
      (item) => item.id === employeeId,
    );
    if (!employee) {
      if (wasSyncedRef.current) {
        wasSyncedRef.current = false;
        restore([]);
      }
      return;
    }

    const entries: ContextPanelRestoreEntry[] = [
      {
        key: employee.id,
        content: (
          <HrEmployeeDetailContextPanel
            employee={employee}
            onSelectMenu={(menuKey) => {
              pushPanel(menuKey);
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
              <HrEmployeeDetailProfileContextPanel employee={employee} />
            ) : (
              <HrEmployeeDetailSubmenuContextPanel
                employee={employee}
                menu={menu}
              />
            ),
          options: { maxW: "440px" },
        });
      }
    }

    wasSyncedRef.current = true;
    restore(entries, { onBack: backPanel, onClose: closePanel });
  }, [employeeId, sectionKey, restore, pushPanel, backPanel, closePanel]);

  // Derived Values
  const itemActions = useMemo<
    DataViewItemActionsGenerator<(typeof DUMMY_EMPLOYEE_ITEMS)[number]>[]
  >(
    () => [
      {
        key: "view",
        label: "Detail",
        icon: EyeIcon,
        onClick: (row) => {
          openPanel(row.id);
        },
      },
      {
        key: "edit",
        label: "Edit",
        icon: PencilSimpleIcon,
        onClick: (row) => {
          toast.info(`Mengedit ${row.name} (demo)`);
        },
      },
    ],
    [openPanel],
  );

  // Derived Values
  const columns = useMemo<
    DataViewTableColumn<(typeof DUMMY_EMPLOYEE_ITEMS)[number]>[]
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
    <AppContentContainer>
      <PageTitle
        title={"Direktori Karyawan"}
        description={
          "Kelola data induk, jabatan, divisi, dan status kepegawaian."
        }
        actions={
          <Button primary={true} variant={"ghost"}>
            <AppIcon icon={PlusIcon} />

            {"Tambah Karyawan"}
          </Button>
        }
      />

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

      <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
        <DataViewTable.Root
          data={DUMMY_EMPLOYEE_ITEMS}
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
          currentDataLength={DUMMY_EMPLOYEE_ITEMS.length}
          totalData={DUMMY_EMPLOYEE_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
