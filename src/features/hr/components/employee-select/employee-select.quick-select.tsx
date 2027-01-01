// src/features/hr/components/employee-select/employee-select.quick-select.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { SegmentGroupInput } from "@/design-system/components/input/segment-group/segment-group-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { HScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type {
  EmployeeSelectQuickGroupKind,
  EmployeeSelectQuickSelectProps,
} from "@/features/hr/types/employee-select.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
import { useMemo } from "react";

const BASE_QUICK_GROUP_OPTIONS = [
  { value: "department", label: "Unit Kerja" },
  { value: "role", label: "Jabatan" },
  { value: "branch", label: "Cabang" },
];

const ALL_QUICK_GROUP_OPTIONS = [
  ...BASE_QUICK_GROUP_OPTIONS,
  { value: "status", label: "Status" },
];

function isQuickGroupKind(
  value: string | null,
): value is EmployeeSelectQuickGroupKind {
  return (
    value === "department" ||
    value === "role" ||
    value === "branch" ||
    value === "status"
  );
}

export const EmployeeSelectQuickSelect = (
  props: EmployeeSelectQuickSelectProps,
) => {
  // Props
  const {
    kind,
    groups,
    showStatusFilter,
    onKindChange,
    onToggleGroup,
    maxSelection,
    currentCount,
  } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Derived Values
  const segmentOptions = useMemo(
    () =>
      showStatusFilter ? ALL_QUICK_GROUP_OPTIONS : BASE_QUICK_GROUP_OPTIONS,
    [showStatusFilter],
  );

  if (isEmptyArray(groups)) return null;

  return (
    <VStack gap={2} w={"full"}>
      <HStack
        justify={"space-between"}
        align={"center"}
        gap={2}
        flexWrap={"wrap"}
        w={"full"}
      >
        <P fontSize={"sm"} fontWeight={"medium"} color={"fg.muted"}>
          Pilih cepat per grup
        </P>

        <SegmentGroupInput
          options={segmentOptions}
          value={kind}
          onValueChange={(details) => {
            if (isQuickGroupKind(details.value)) {
              onKindChange(details.value);
            }
          }}
        />
      </HStack>

      <HScrollContainer gap={2} w={"full"} showScrollButtons={false}>
        {groups.map((group) => {
          const isAllSelected =
            group.count > 0 && group.selectedCount === group.count;
          const isPartialSelected =
            group.selectedCount > 0 && group.selectedCount < group.count;
          const isActive = isAllSelected || isPartialSelected;
          const isLimitBlocked =
            !isAllSelected &&
            maxSelection !== undefined &&
            currentCount >= maxSelection &&
            group.selectedCount === 0;
          const countLabel =
            group.selectedCount > 0
              ? `${group.selectedCount}/${group.count}`
              : `${group.count}`;

          return (
            <Button
              key={group.key}
              variant={isActive ? "subtle" : "outline"}
              colorPalette={isActive ? themeColorPalette : "neutral"}
              flexShrink={0}
              disabled={isLimitBlocked}
              onClick={() => onToggleGroup(group)}
            >
              {isAllSelected && <AppIcon icon={CheckIcon} weight={"bold"} />}

              {isPartialSelected && (
                <AppIcon icon={MinusIcon} weight={"bold"} />
              )}

              {`${group.label} (${countLabel})`}
            </Button>
          );
        })}
      </HScrollContainer>
    </VStack>
  );
};
