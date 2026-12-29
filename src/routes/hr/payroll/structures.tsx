// src/routes/hr/payroll/structures.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon, StackIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Struktur Staf Reguler",
    subtitle: "Gaji Pokok + Transport + Makan + BPJS",
    meta: "64 karyawan",
  },
  {
    id: "2",
    title: "Struktur Supervisor & Manajer",
    subtitle: "Gaji Pokok + Tunj. Jabatan + BPJS + PPh 21",
    meta: "22 karyawan",
  },
] as const;

export const Route = createFileRoute("/hr/payroll/structures")({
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
            <Heading size={"xl"}>{"Struktur Gaji"}</Heading>
            <P color={"fg.muted"}>
              {"Kelompokkan komponen gaji berdasarkan grade atau jabatan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Struktur"}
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
              <AppIcon icon={StackIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Daftar Struktur"}</P>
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
                  <VStack minW={"240px"}>
                    <P fontWeight={"medium"}>{item.title}</P>
                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.subtitle}
                    </P>
                  </VStack>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {item.meta}
                  </P>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
