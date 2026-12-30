// src/routes/ess/notifications.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { BellIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const NOTIFICATION_ITEMS = [
  {
    id: "nt-1",
    title: "Slip gaji Desember 2026 sudah tersedia",
    description: "Anda dapat mengunduh slip gaji melalui menu Slip Gaji.",
    time: "2 jam lalu",
    unread: true,
  },
  {
    id: "nt-2",
    title: "Pengajuan lembur menunggu persetujuan",
    description: "Pengajuan lembur tanggal 29 Des 2026 sedang ditinjau atasan.",
    time: "Kemarin",
    unread: true,
  },
  {
    id: "nt-3",
    title: "Tukar shift disetujui",
    description: "Permintaan tukar shift dengan Dimas Saputra telah disetujui.",
    time: "12 Des 2026",
    unread: false,
  },
] as const;

export const Route = createFileRoute("/ess/notifications")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Notifikasi"}
          description={
            "Pembaruan terkait presensi, jadwal, pengajuan, dan penggajian."
          }
        />

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={BellIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Daftar Notifikasi"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {NOTIFICATION_ITEMS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={4}
                  justify={"space-between"}
                  align={"start"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack gap={1} flex={1} minW={"220px"}>
                    <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                      <P fontWeight={"medium"}>{item.title}</P>

                      {item.unread && (
                        <Badge variant={"subtle"} colorPalette={"blue"}>
                          {"Baru"}
                        </Badge>
                      )}
                    </HStack>

                    <P fontSize={"sm"} color={"fg.muted"}>
                      {item.description}
                    </P>
                  </VStack>

                  <P fontSize={"xs"} color={"fg.subtle"}>
                    {item.time}
                  </P>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
