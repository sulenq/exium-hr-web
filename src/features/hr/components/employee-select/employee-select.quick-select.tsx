// src/features/hr/components/employee-select/employee-select.quick-select.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { SegmentGroupInput } from "@/design-system/components/input/segment-group/segment-group-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { HScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type {
  EmployeeSelectQuickGroupKind,
  EmployeeSelectQuickSelectProps,
} from "@/features/hr/types/employee-select.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";

const QUICK_GROUP_OPTIONS = [
  { value: "department", label: "Unit Kerja" },
  { value: "role", label: "Jabatan" },
];

export const EmployeeSelectQuickSelect = (
  props: EmployeeSelectQuickSelectProps,
) => {
  // Props
  const {
    kind,
    groups,
    onKindChange,
    onToggleGroup,
    maxSelection,
    currentCount,
  } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  if (isEmptyArray(groups)) return null;

  return (
    <VStack gap={2} w={"full"}>
      <HStack justify={"space-between"} align={"center"} gap={2} w={"full"}>
        <P fontSize={"sm"} fontWeight={"medium"} color={"fg.muted"}>
          Pilih cepat
        </P>

        <SegmentGroupInput
          options={QUICK_GROUP_OPTIONS}
          value={kind}
          onValueChange={(details) => {
            if (details.value === "department" || details.value === "role") {
              onKindChange(details.value as EmployeeSelectQuickGroupKind);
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
          const isLimitBlocked =
            !isAllSelected &&
            maxSelection !== undefined &&
            currentCount >= maxSelection &&
            group.selectedCount === 0;
          const countLabel =
            group.selectedCount > 0
              ? `${group.selectedCount}/${group.count}`
              : String(group.count);

          return (
            <Button
              key={group.key}
              variant={
                isAllSelected || isPartialSelected ? "subtle" : "outline"
              }
              colorPalette={
                isAllSelected || isPartialSelected
                  ? themeColorPalette
                  : "neutral"
              }
              flexShrink={0}
              disabled={isLimitBlocked}
              onClick={() => onToggleGroup(group)}
            >
              {isAllSelected && <AppIcon icon={CheckIcon} weight={"bold"} />}

              {isPartialSelected && (
                <AppIcon icon={MinusIcon} weight={"bold"} />
              )}

              {group.label}

              <Badge
                variant={"subtle"}
                colorPalette={
                  isAllSelected || isPartialSelected
                    ? themeColorPalette
                    : "neutral"
                }
              >
                {countLabel}
              </Badge>
            </Button>
          );
        })}
      </HScrollContainer>
    </VStack>
  );
};
