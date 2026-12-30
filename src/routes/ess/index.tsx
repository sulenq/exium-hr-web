// src/routes/ess/index.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import {
  CalendarDotsIcon,
  FingerprintIcon,
  NotebookIcon,
  ReceiptIcon,
} from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const ESS_QUICK_ITEMS = [
  {
    icon: FingerprintIcon,
    title: "Presensi",
    description: "Catat kehadiran masuk dan pulang hari ini.",
  },
  {
    icon: CalendarDotsIcon,
    title: "Jadwal Saya",
    description: "Lihat jadwal shift dan agenda kerja Anda.",
  },
  {
    icon: NotebookIcon,
    title: "Pengajuan",
    description: "Ajukan cuti, izin, lembur, atau tukar shift.",
  },
  {
    icon: ReceiptIcon,
    title: "Slip Gaji",
    description: "Tinjau dan unduh riwayat slip gaji bulanan.",
  },
] as const;

export const Route = createFileRoute("/ess/")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { user } = useAuthSession();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
          description={
            "Ringkasan aktivitas, jadwal, dan kebutuhan mandiri Anda."
          }
        />

        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4} w={"full"}>
          {ESS_QUICK_ITEMS.map((item) => (
            <VStack
              key={item.title}
              gap={2}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <AppIcon icon={item.icon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{item.title}</P>

              <P fontSize={"sm"} color={"fg.subtle"}>
                {item.description}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
      </AppContentContainer>
    </EssAppShell>
  );
}
