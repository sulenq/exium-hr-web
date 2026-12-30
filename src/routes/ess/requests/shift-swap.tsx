// src/routes/ess/requests/shift-swap.tsx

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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { ArrowsLeftRightIcon, PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const SHIFT_SWAP_REQUESTS = [
  {
    id: "sw-1",
    date: "Rab, 31 Des 2026",
    fromShift: "Shift Siang (13:00 – 21:00)",
    toShift: "Shift Pagi (08:00 – 16:00)",
    partner: "Rina Pratama",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "sw-2",
    date: "Jum, 12 Des 2026",
    fromShift: "Shift Pagi (08:00 – 16:00)",
    toShift: "Shift Siang (13:00 – 21:00)",
    partner: "Dimas Saputra",
    status: "Disetujui",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/ess/requests/shift-swap")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Tukar Shift"}</Heading>

            <P color={"fg.muted"}>
              {"Ajukan pertukaran jadwal shift dengan rekan kerja Anda."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Tukar Shift"}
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
              <AppIcon icon={ArrowsLeftRightIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Riwayat Tukar Shift"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {SHIFT_SWAP_REQUESTS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"160px"}>
                    <P fontWeight={"medium"}>{item.date}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`Dengan: ${item.partner}`}
                    </P>
                  </VStack>

                  <VStack minW={"220px"}>
                    <P fontSize={"sm"}>{item.fromShift}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`→ ${item.toShift}`}
                    </P>
                  </VStack>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
