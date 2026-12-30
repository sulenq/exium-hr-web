// src/features/hr/pages/hr.employee-detail.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import type { HrEmployeeDetailPageProps } from "@/features/hr/types/hr-employee-detail.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

export function HrEmployeeDetailPage(props: HrEmployeeDetailPageProps) {
  // Props
  const { employeeId } = props;

  // Hooks
  const navigate = useNavigate();

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  return (
    <AppContentContainer>
      <PageTitle
        title={"Detail Karyawan"}
        description={
          "Ringkasan singkat karyawan — pilih sub-menu untuk melihat data lengkap."
        }
        actions={
          <Button
            variant={"outline"}
            onClick={() => {
              void navigate({ to: "/hr/employees" });
            }}
          >
            <AppIcon icon={ArrowLeftIcon} />

            {"Kembali"}
          </Button>
        }
      />

      {/* Brief employee summary — full data lives inside each sub-menu */}
      <HStack
        gap={4}
        p={5}
        align={"center"}
        flexWrap={"wrap"}
        rounded={radii.container}
        bg={"bg.body"}
      >
        <Avatar
          name={"Alya Putri Rahma"}
          size={"lg"}
          colorPalette={colorPalette}
          flexShrink={0}
        />

        <VStack gap={1} flex={1} minW={"200px"}>
          <HStack gap={2} align={"center"} flexWrap={"wrap"}>
            <P fontSize={"lg"} fontWeight={"semibold"}>
              {"Alya Putri Rahma"}
            </P>

            <Badge variant={"subtle"} colorPalette={"green"}>
              {"Aktif"}
            </Badge>
          </HStack>

          <P fontSize={"sm"} color={"fg.muted"}>
            {`ID: ${employeeId} • People Operations • Kantor Pusat`}
          </P>
        </VStack>
      </HStack>

      <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
        {EMPLOYEE_SUBMENUS.map((menu) => (
          <VStack
            key={menu.key}
            as={"button"}
            textAlign={"left"}
            gap={2}
            p={5}
            rounded={radii.container}
            bg={"bg.body"}
            cursor={"pointer"}
            transition={"background-color 120ms ease"}
            _hover={{ bg: "bg.subtle" }}
            onClick={() => {
              toast.info(`Membuka ${menu.title} (${employeeId}) — demo`);
            }}
          >
            <AppIcon icon={menu.icon} color={"fg.muted"} />

            <P fontWeight={"semibold"}>{menu.title}</P>

            <P fontSize={"sm"} color={"fg.subtle"}>
              {menu.description}
            </P>
          </VStack>
        ))}
      </SimpleGrid>
    </AppContentContainer>
  );
}
