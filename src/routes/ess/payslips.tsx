// src/routes/ess/payslips.tsx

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
import { DownloadSimpleIcon, ReceiptIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const PAYSLIP_ITEMS = [
  {
    id: "ps-2026-12",
    period: "Desember 2026",
    paidAt: "25 Des 2026",
    netSalary: "Rp 8.450.000",
    status: "Dibayar",
    colorPalette: "green",
  },
  {
    id: "ps-2026-11",
    period: "November 2026",
    paidAt: "25 Nov 2026",
    netSalary: "Rp 8.200.000",
    status: "Dibayar",
    colorPalette: "green",
  },
  {
    id: "ps-2026-10",
    period: "Oktober 2026",
    paidAt: "25 Okt 2026",
    netSalary: "Rp 8.200.000",
    status: "Dibayar",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/ess/payslips")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Slip Gaji"}</Heading>

          <P color={"fg.muted"}>
            {"Tinjau dan unduh riwayat slip gaji bulanan Anda."}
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
              <AppIcon icon={ReceiptIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Riwayat Slip Gaji"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {PAYSLIP_ITEMS.map((item, index) => (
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
                    <P fontWeight={"medium"}>{item.period}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`Dibayar: ${item.paidAt}`}
                    </P>
                  </VStack>

                  <P fontWeight={"semibold"} minW={"140px"}>
                    {item.netSalary}
                  </P>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>

                  <Button variant={"outline"} size={"sm"}>
                    <AppIcon icon={DownloadSimpleIcon} />

                    {"Unduh PDF"}
                  </Button>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </EssAppShell>
  );
}

