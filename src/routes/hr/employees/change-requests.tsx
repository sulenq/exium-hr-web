// src/routes/hr/employees/change-requests.tsx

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
import { ListChecksIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const CHANGE_REQUESTS = [
  {
    id: "cr-1",
    employee: "Alya Putri Rahma",
    field: "Alamat Domisili",
    detail: "Pembaruan alamat rumah & kode pos",
    submittedAt: "29 Des 2026",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "cr-2",
    employee: "Dimas Saputra",
    field: "Rekening Bank",
    detail: "Perubahan nomor rekening penggajian",
    submittedAt: "27 Des 2026",
    status: "Disetujui",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/employees/change-requests")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Permintaan Ubah Data"}</Heading>

          <P color={"fg.muted"}>
            {"Tinjau pengajuan perubahan data pribadi dari karyawan."}
          </P>
        </VStack>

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

              <P fontWeight={"semibold"}>{"Antrean Permintaan"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {CHANGE_REQUESTS.map((item, index) => (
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
                  <VStack minW={"180px"}>
                    <P fontWeight={"medium"}>{item.employee}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.submittedAt}
                    </P>
                  </VStack>

                  <VStack minW={"220px"}>
                    <P fontSize={"sm"}>{item.field}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.detail}
                    </P>
                  </VStack>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>

                  {item.status === "Menunggu" && (
                    <HStack gap={2}>
                      <Button variant={"outline"} size={"sm"}>
                        {"Tolak"}
                      </Button>

                      <Button primary={true} size={"sm"}>
                        {"Setujui"}
                      </Button>
                    </HStack>
                  )}
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
