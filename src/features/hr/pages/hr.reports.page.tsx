// src/features/hr/pages/hr.reports.page.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HR_REPORTS } from "@/features/hr/constants/hr-reports.constant";
import { PageTitle } from "@/features/shared/components/page-title";

export function HrReportsPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Laporan"}
        description={"Pusat laporan operasional HR, kehadiran, dan penggajian."}
      />

      <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
        {HR_REPORTS.map((r) => (
          <VStack
            key={r.title}
            gap={2}
            p={5}
            rounded={radii.container}
            bg={"bg.body"}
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
  );
}
