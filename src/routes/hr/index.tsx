// src/routes/hr/index.tsx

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
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import {
  ArrowsLeftRightIcon,
  CalendarDotsIcon,
  CurrencyCircleDollarIcon,
  DatabaseIcon,
  UsersIcon,
} from "@phosphor-icons/react";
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
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"start"}
          gap={4}
          flexWrap={"wrap"}
          w={"full"}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"HR Admin Dashboard"}</Heading>

            <P color={"fg.muted"}>
              {
                "Pusat operasional karyawan, kehadiran, payroll, dan master data."
              }
            </P>
          </VStack>

          <NavLink to={"/ess"} asChild={true}>
            <Button variant={"subtle"} colorPalette={"neutral"}>
              <AppIcon icon={ArrowsLeftRightIcon} />
              {"Switch ke Portal Karyawan"}
            </Button>
          </NavLink>
        </HStack>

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
      </VStack>
    </HrAppShell>
  );
}
