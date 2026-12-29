// src/routes/ess/index.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import {
  ArrowsLeftRightIcon,
  CalendarDotsIcon,
  FingerprintIcon,
  NotebookIcon,
  ReceiptIcon,
} from "@phosphor-icons/react";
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
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"start"}
          gap={4}
          flexWrap={"wrap"}
          w={"full"}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>
              {user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
            </Heading>

            <P color={"fg.muted"}>
              {"Ringkasan aktivitas, jadwal, dan kebutuhan mandiri Anda."}
            </P>
          </VStack>

          <NavLink to={"/hr"} asChild={true}>
            <Button variant={"subtle"} colorPalette={"neutral"}>
              <AppIcon icon={ArrowsLeftRightIcon} />
              {"Switch ke HR Admin"}
            </Button>
          </NavLink>
        </HStack>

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
      </VStack>
    </EssAppShell>
  );
}
