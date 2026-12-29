// src/routes/hr/reports/payroll-tax.tsx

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
import { DownloadSimpleIcon, FileTextIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    title: "Payroll & PPh 21 Desember 2026",
    subtitle: "Total Netto: Rp 1.084.500.000 • PPh 21: Rp 42.100.000",
  },
  {
    id: "2",
    title: "Payroll & PPh 21 November 2026",
    subtitle: "Total Netto: Rp 1.061.200.000 • PPh 21: Rp 40.300.000",
  },
] as const;

export const Route = createFileRoute("/hr/reports/payroll-tax")({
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
            <Heading size={"xl"}>{"Laporan Penggajian & Pajak"}</Heading>
            <P color={"fg.muted"}>
              {"Ringkasan payroll, iuran BPJS, dan potongan PPh 21."}
            </P>
          </VStack>
          <Button variant={"outline"}>
            <AppIcon icon={DownloadSimpleIcon} />
            {"Ekspor PDF"}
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
              <AppIcon icon={FileTextIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Periode Tersedia"}</P>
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
                  <Button variant={"outline"} size={"sm"}>
                    <AppIcon icon={DownloadSimpleIcon} />
                    {"Unduh"}
                  </Button>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
