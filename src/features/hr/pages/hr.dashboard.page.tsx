// src/features/hr/pages/hr.dashboard.page.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HR_OVERVIEW_ITEMS } from "@/features/hr/constants/hr-overview.constant";
import { PageTitle } from "@/features/shared/components/page-title";

export function HrDashboardPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"HR Admin Dashboard"}
        description={
          "Pusat operasional karyawan, kehadiran, payroll, dan master data."
        }
      />

      <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
        {HR_OVERVIEW_ITEMS.map((item) => (
          <VStack
            key={item.title}
            gap={2}
            p={5}
            rounded={radii.container}
            bg={"bg.body"}
          >
            <AppIcon icon={item.icon} color={"fg.muted"} />

            <P fontWeight={"semibold"}>{item.title}</P>

            <P fontSize={"sm"} color={"fg.subtle"}>
              {item.description}
            </P>
          </VStack>
        ))}
      </SimpleGrid>
    </AppContentContainer>
  );
}
