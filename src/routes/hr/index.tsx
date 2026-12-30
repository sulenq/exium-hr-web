// src/routes/hr/index.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import {
  CalendarDotsIcon,
  CurrencyCircleDollarIcon,
  DatabaseIcon,
  UsersIcon,
} from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const HR_OVERVIEW_ITEMS = [
  {
    icon: UsersIcon,
    title: "Karyawan",
    description: "Direktori, mutasi, permintaan ubah data, dan dokumen.",
  },
  {
    icon: CalendarDotsIcon,
    title: "Waktu & Kehadiran",
    description: "Presensi, jadwal shift, cuti, izin, dan lembur.",
  },
  {
    icon: CurrencyCircleDollarIcon,
    title: "Penggajian",
    description: "Run payroll, THR & bonus, komponen gaji, dan potongan.",
  },
  {
    icon: DatabaseIcon,
    title: "Master Data",
    description:
      "Organisasi, role & approval, kebijakan waktu, dan tabel lookup.",
  },
] as const;

export const Route = createFileRoute("/hr/")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"HR Admin Dashboard"}
          description={
            "Pusat operasional karyawan, kehadiran, payroll, dan master data."
          }
        />

        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4} w={"full"}>
          {HR_OVERVIEW_ITEMS.map((item) => (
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
    </HrAppShell>
  );
}
