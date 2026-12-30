// src/routes/hr/reports/index.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import {
  CalendarCheckIcon,
  FileTextIcon,
  FingerprintIcon,
} from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const REPORTS = [
  {
    icon: FingerprintIcon,
    title: "Laporan Kehadiran",
    description: "Rekap hadir, terlambat, alpa, dan durasi kerja per periode.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Cuti & Lembur",
    description: "Rekap penggunaan cuti, izin, dan jam lembur lintas unit.",
  },
  {
    icon: FileTextIcon,
    title: "Penggajian & Pajak",
    description: "Ringkasan payroll, BPJS, PPh 21, dan ekspor CSV/PDF.",
  },
] as const;

export const Route = createFileRoute("/hr/reports/")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Laporan"}
          description={
            "Pusat laporan operasional HR, kehadiran, dan penggajian."
          }
        />
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {REPORTS.map((r) => (
            <VStack
              key={r.title}
              gap={2}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <AppIcon icon={r.icon} color={"fg.muted"} />
              <P fontWeight={"semibold"}>{r.title}</P>
              <P fontSize={"sm"} color={"fg.subtle"}>
                {r.description}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
      </AppContentContainer>
    </HrAppShell>
  );
}
