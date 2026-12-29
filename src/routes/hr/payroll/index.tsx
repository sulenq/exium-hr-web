// src/routes/hr/payroll/index.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { CurrencyCircleDollarIcon, PlayIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const STATS = [
  {
    label: "Total Payroll Des 2026",
    value: "Rp 1.08M",
    helper: "128 karyawan",
  },
  { label: "Status Periode", value: "Selesai", helper: "Dibayar 25 Des 2026" },
  {
    label: "Periode Berikutnya",
    value: "Jan 2027",
    helper: "Cut-off 20 Jan 2027",
  },
] as const;

const ITEMS = [
  {
    id: "1",
    title: "Payroll Desember 2026",
    subtitle: "128 karyawan • Rp 1.084.500.000",
    status: "Selesai",
    colorPalette: "green",
  },
  {
    id: "2",
    title: "Payroll November 2026",
    subtitle: "126 karyawan • Rp 1.061.200.000",
    status: "Selesai",
    colorPalette: "green",
  },
] as const;

export const Route = createFileRoute("/hr/payroll/")({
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
            <Heading size={"xl"}>{"Proses Payroll"}</Heading>
            <P color={"fg.muted"}>
              {"Ringkasan perhitungan dan pembayaran gaji bulanan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlayIcon} />
            {"Jalankan Payroll"}
          </Button>
        </HStack>
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {STATS.map((s) => (
            <VStack
              key={s.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {s.label}
              </P>
              <Heading size={"lg"}>{s.value}</Heading>
              <P fontSize={"xs"} color={"fg.subtle"}>
                {s.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={CurrencyCircleDollarIcon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{"Periode Payroll"}</P>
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
