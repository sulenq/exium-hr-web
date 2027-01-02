// src/features/hr/components/dashboard/overview/overview-approval-queue-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { VerificationTrigger } from "@/design-system/components/feedback/verification-trigger/verification-trigger";
import { InfoTip } from "@/design-system/components/input/toggle-tip/toggle-tip";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import type { OverviewApprovalQueueCardProps } from "@/features/hr/types/hr-dashboard.type";
import { isEmptyArray } from "@/shared/utils/data/array";

export function OverviewApprovalQueueCard(
  props: OverviewApprovalQueueCardProps,
) {
  // Props
  const { items, onResolve } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack gap={4} p={4} rounded={radii.container} bg={"bg.body"} w={"full"}>
      <HStack justify={"space-between"} align={"center"} gap={2}>
        <HStack align={"center"} gap={2} minW={0}>
          <Heading size={"sm"}>{"Antrean Persetujuan Terbaru"}</Heading>

          <InfoTip
            contentProps={{ maxW: "320px", px: 3, py: 2 }}
            appIconProps={{ size: "sm", color: "fg.muted" }}
          >
            {"Tindak lanjuti langsung tanpa berpindah halaman."}
          </InfoTip>
        </HStack>

        <NavLink to={"/hr/leave/requests"} asChild={true}>
          <Button variant={"outline"}>{"Semua Antrean"}</Button>
        </NavLink>
      </HStack>

      {isEmptyArray(items) && (
        <VStack
          gap={1}
          p={6}
          rounded={radii.component}
          bg={"bg.subtle"}
          align={"center"}
        >
          <P fontWeight={"medium"}>{"Semua antrean sudah selesai"}</P>

          <P fontSize={"sm"} color={"fg.subtle"}>
            {"Tidak ada pengajuan menunggu verifikasi saat ini."}
          </P>
        </VStack>
      )}

      {!isEmptyArray(items) && (
        <VStack gap={2} w={"full"}>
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
                  title={`Verifikasi ${item.category}`}
                  approveLabel={"Setujui"}
                  description={`${item.employeeName} • ${item.title}`}
                  onConfirm={async (decision) => {
                    onResolve(item.id);
                    if (decision === "approve") {
                      toast.success(
                        `${item.category} ${item.employeeName} disetujui.`,
                      );
                    } else {
                      toast.info(
                        `${item.category} ${item.employeeName} ditolak.`,
                      );
                    }
                  }}
                />
              </HStack>
            </HStack>
          ))}
        </VStack>
      )}
    </VStack>
  );
}
