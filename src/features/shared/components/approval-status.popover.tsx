// src/features/shared/components/approval-status.popover.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Popover } from "@/design-system/components/overlay/popover/popover";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import type { ApprovalStatusPopoverProps } from "@/features/shared/types/approval-status-popover.type";
import type { ApprovalStatus } from "@/shared/types/approval.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import {
  CheckCircleIcon,
  ClockIcon,
  MinusCircleIcon,
  XCircleIcon,
} from "@phosphor-icons/react";

const STATUS_META: Record<
  ApprovalStatus,
  { label: string; colorPalette: string }
> = {
  pending: { label: "Menunggu", colorPalette: "orange" },
  in_progress: { label: "Diproses", colorPalette: "blue" },
  approved: { label: "Disetujui", colorPalette: "green" },
  rejected: { label: "Ditolak", colorPalette: "red" },
  cancelled: { label: "Dibatalkan", colorPalette: "neutral" },
};

export const ApprovalStatusPopover = (props: ApprovalStatusPopoverProps) => {
  // Props
  const {
    summary,
    fallbackLabel = "Menunggu",
    fallbackColorPalette = "neutral",
  } = props;

  if (!summary) {
    return (
      <Badge variant={"subtle"} colorPalette={fallbackColorPalette}>
        {fallbackLabel}
      </Badge>
    );
  }

  // Derived Values
  const meta = STATUS_META[summary.status];
  const label =
    (summary.status === "pending" || summary.status === "in_progress") &&
    summary.totalSteps > 1
      ? `${meta.label} (${summary.approvedCount}/${summary.totalSteps})`
      : meta.label;

  if (isEmptyArray(summary.steps)) {
    return (
      <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
        {label}
      </Badge>
    );
  }

  return (
    <Popover.Root positioning={{ placement: "bottom-start" }}>
      <Popover.Trigger asChild={true}>
        <Badge
          as={"button"}
          variant={"subtle"}
          colorPalette={meta.colorPalette}
          cursor={"pointer"}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {label}
        </Badge>
      </Popover.Trigger>

      <Popover.Positioner>
        <Popover.Content w={"280px"}>
          <Popover.Header>
            <P fontSize={"sm"} fontWeight={"medium"}>
              {"Alur Persetujuan"}
            </P>
          </Popover.Header>

          <Popover.Body>
            <VStack gap={3} w={"full"}>
              {summary.steps.map((step) => {
                const icon =
                  step.status === "approved"
                    ? CheckCircleIcon
                    : step.status === "rejected"
                      ? XCircleIcon
                      : step.status === "skipped"
                        ? MinusCircleIcon
                        : ClockIcon;
                const iconColor =
                  step.status === "approved"
                    ? "green.fg"
                    : step.status === "rejected"
                      ? "red.fg"
                      : step.status === "skipped"
                        ? "fg.subtle"
                        : "orange.fg";

                return (
                  <HStack key={step.order} gap={2} align={"start"} w={"full"}>
                    <AppIcon
                      icon={icon}
                      color={iconColor}
                      mt={0.5}
                      flexShrink={0}
                    />

                    <VStack gap={0.5} flex={1} minW={0}>
                      <P fontSize={"sm"} fontWeight={"medium"} lineClamp={1}>
                        {`${step.order}. ${step.label}`}
                      </P>

                      <P fontSize={"xs"} color={"fg.subtle"} lineClamp={1}>
                        {step.actedByName ?? step.approverName ?? "Menunggu"}
                      </P>

                      {step.note && (
                        <P fontSize={"xs"} color={"fg.muted"}>
                          {step.note}
                        </P>
                      )}
                    </VStack>
                  </HStack>
                );
              })}
            </VStack>
          </Popover.Body>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  );
};

