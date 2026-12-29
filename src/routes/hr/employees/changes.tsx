// src/routes/hr/employees/changes.tsx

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
import { ArrowsLeftRightIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const CHANGE_ITEMS = [
  {
    id: "chg-1",
    employee: "Budi Santoso",
    type: "Promosi Jabatan",
    detail: "Payroll Officer → Payroll Specialist",
    effectiveDate: "1 Jan 2027",
    status: "Terjadwal",
    colorPalette: "blue",
  },
  {
    id: "chg-2",
    employee: "Rina Pratama",
    type: "Perubahan Status",
    detail: "PKWT → PKWTT",
    effectiveDate: "1 Des 2026",
    status: "Selesai",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/employees/changes")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Perubahan & Mutasi"}</Heading>

          <P color={"fg.muted"}>
            {
              "Riwayat perubahan jabatan, status kerja, dan penyesuaian data karyawan."
            }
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
              <AppIcon icon={ArrowsLeftRightIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Riwayat Perubahan"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {CHANGE_ITEMS.map((item, index) => (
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
                      {item.type}
                    </P>
                  </VStack>

                  <VStack minW={"220px"}>
                    <P fontSize={"sm"}>{item.detail}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`Efektif: ${item.effectiveDate}`}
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
