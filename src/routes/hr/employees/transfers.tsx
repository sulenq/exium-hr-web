// src/routes/hr/employees/transfers.tsx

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
import { FolderSimpleUserIcon, PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const TRANSFER_ITEMS = [
  {
    id: "tr-1",
    employee: "Citra Lestari",
    fromUnit: "Cabang Bandung • Operasional",
    toUnit: "Kantor Pusat • Operasional",
    effectiveDate: "15 Jan 2027",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "tr-2",
    employee: "Dimas Saputra",
    fromUnit: "Cabang Surabaya • IT Support",
    toUnit: "Kantor Pusat • Teknologi",
    effectiveDate: "1 Nov 2026",
    status: "Selesai",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/employees/transfers")({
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
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Transfer & Mutasi"}</Heading>

            <P color={"fg.muted"}>
              {"Kelola perpindahan unit, divisi, maupun lokasi kerja karyawan."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Buat Mutasi"}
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
              <AppIcon icon={FolderSimpleUserIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Daftar Transfer"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {TRANSFER_ITEMS.map((item, index) => (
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
                    <P fontWeight={"medium"}>{item.employee}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`Efektif: ${item.effectiveDate}`}
                    </P>
                  </VStack>

                  <VStack minW={"240px"}>
                    <P fontSize={"sm"}>{item.fromUnit}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`→ ${item.toUnit}`}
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
    </HrAppShell>
  );
}

