// src/features/hr/components/dashboard/summary/summary-approval-queue-card.tsx

import EmptyState from "@/design-system/components/feedback/empty-state/empty-state";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DashboardCardHeader } from "@/features/hr/components/dashboard/dashboard-card-header";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import type { SummaryApprovalQueueCardProps } from "@/features/hr/types/hr-dashboard.type";
import { t } from "@/shared/libs/i18n";
import { isEmptyArray } from "@/shared/utils/data/array";

export function SummaryApprovalQueueCard(props: SummaryApprovalQueueCardProps) {
  // Props
  const { items, onResolve } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack rounded={radii.container} bg={"bg.body"} w={"full"}>
      <DashboardCardHeader
        title={t["hr.dashboard.summary.approval_queue.title"]()}
        infoTip={t["hr.dashboard.summary.approval_queue.info"]()}
        actionLabel={t["hr.dashboard.summary.approval_queue.action"]()}
        actionTo={"/hr/leave/requests"}
      />

      <VStack gap={2} p={4} pt={0} w={"full"}>
        {isEmptyArray(items) && (
          <EmptyState
            title={t["hr.dashboard.summary.approval_queue.empty_title"]()}
            description={t[
              "hr.dashboard.summary.approval_queue.empty_description"
            ]()}
          />
        )}

        {!isEmptyArray(items) && (
          <>
            {items.map((item) => (
              <HStack
                key={item.id}
                justify={"space-between"}
                align={"center"}
                gap={3}
                p={3}
                rounded={radii.component}
                bg={"bg.subtle"}
                flexWrap={"wrap"}
              >
                <VStack flex={1} minW={"200px"} gap={1}>
                  <HrEmployeeUserCell
                    employeeId={item.employeeId}
                    name={item.employeeName}
                    subtitle={`${item.title} • ${item.meta}`}
                  />
                </VStack>

                <HStack gap={2} align={"center"} flexShrink={0}>
                  <Badge variant={"subtle"} colorPalette={"neutral"}>
                    {item.category}
                  </Badge>

                  <VerificationTrigger
                    modalKey={`hr-dash-verify-${item.id}`}
                    title={t[
                      "hr.dashboard.summary.approval_queue.verify_title"
                    ]({ category: item.category })}
                    approveLabel={t[
                      "hr.dashboard.summary.approval_queue.approve_label"
                    ]()}
                    description={`${item.employeeName} • ${item.title}`}
                    onConfirm={async (decision) => {
                      onResolve(item.id);
                      if (decision === "approve") {
                        toast.success(
                          t[
                            "hr.dashboard.summary.approval_queue.approved_toast"
                          ]({
                            category: item.category,
                            name: item.employeeName,
                          }),
                        );
                      } else {
                        toast.info(
                          t[
                            "hr.dashboard.summary.approval_queue.rejected_toast"
                          ]({
                            category: item.category,
                            name: item.employeeName,
                          }),
                        );
                      }
                    }}
                  />
                </HStack>
              </HStack>
            ))}
          </>
        )}
      </VStack>
    </VStack>
  );
}
