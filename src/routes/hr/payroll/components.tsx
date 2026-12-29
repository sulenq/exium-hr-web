// src/routes/hr/payroll/components.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Gaji Pokok",
    subtitle: "basic_salary • Tetap",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "2",
    title: "Tunjangan Transport",
    subtitle: "transport_allowance • Harian",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "3",
    title: "BPJS Kesehatan (1%)",
    subtitle: "bpjs_kes_emp • Formula",
    type: "Potongan",
    colorPalette: "red",
  },
  {
    id: "4",
    title: "PPh 21",
    subtitle: "pph21_tax • Formula",
    type: "Potongan",
    colorPalette: "red",
  },
] as const;

export const Route = createFileRoute("/hr/payroll/components")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Komponen Gaji"}</Heading>
            <P color={"fg.muted"}>
              {"Atur komponen pendapatan, potongan, dan formula perhitungan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Komponen"}
          </Button>
        </HStack>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={SlidersHorizontalIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Daftar Komponen"}</P>
            </HStack>
            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>
          <Separator />
          <VStack>
            {ITEMS.map((item, idx) => (
              <VStack key={item.id}>
                {idx > 0 && <Separator />}
                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"220px"}>
                    <P fontWeight={"medium"}>{item.title}</P>
                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.subtitle}
                    </P>
                  </VStack>
                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.type}
                  </Badge>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
