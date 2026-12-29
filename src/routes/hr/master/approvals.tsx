// src/routes/hr/master/approvals.tsx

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
import { ListChecksIcon, PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Pengajuan Cuti & Izin",
    subtitle: "Atasan Langsung → HR Manager",
  },
  {
    id: "2",
    title: "Pengajuan Lembur",
    subtitle: "Atasan Langsung → HR Admin",
  },
  {
    id: "3",
    title: "Tukar Shift",
    subtitle: "Rekan Pengganti → Supervisor Unit",
  },
] as const;

export const Route = createFileRoute("/hr/master/approvals")({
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
            <Heading size={"xl"}>{"Alur Persetujuan"}</Heading>
            <P color={"fg.muted"}>
              {"Konfigurasi jenjang approval tiap jenis pengajuan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Alur"}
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
              <AppIcon icon={ListChecksIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Daftar Alur"}</P>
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
                  <VStack>
                    <P fontWeight={"medium"}>{item.title}</P>
                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.subtitle}
                    </P>
                  </VStack>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
