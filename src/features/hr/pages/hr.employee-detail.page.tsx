// src/features/hr/pages/hr.employee-detail.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import {
  AStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { UserIdCard } from "@/features/auth/components/ui/user-id-card";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import type { HrEmployeeDetailPageProps } from "@/features/hr/types/hr-employee-detail.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";

export function HrEmployeeDetailPage(props: HrEmployeeDetailPageProps) {
  // Props
  const { employeeId } = props;

  // Hooks
  const navigate = useNavigate();

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const employee =
    DUMMY_EMPLOYEE_ITEMS.find((item) => item.id === employeeId) ??
    DUMMY_EMPLOYEE_ITEMS[0];

  const idCardUser = {
    id: employee.id,
    name: employee.name,
    email: employee.nip,
    role: "internal" as const,
    department: employee.department,
    createdAt: "",
    updatedAt: "",
  };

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

      <AStack align={"start"} gap={4} w={"full"}>
        <VStack
          align={"center"}
          gap={2}
          p={4}
          w={{ base: "full", lg: "260px" }}
          flexShrink={0}
          rounded={radii.container}
          bg={"bg.body"}
        >
          <UserIdCard
            maxW={"180px"}
            user={idCardUser}
            subtitle={`${employee.role} • ${employee.department}`}
            badge={
              <Badge variant={"subtle"} colorPalette={employee.colorPalette}>
                {employee.status}
              </Badge>
            }
          />

          <P fontSize={"xs"} color={"fg.subtle"} textAlign={"center"}>
            {`${employee.nip} • ${employee.branch}`}
          </P>
        </VStack>

        <SimpleGrid
          flex={1}
          minW={0}
          minChildWidth={"220px"}
          gap={2}
          w={"full"}
        >
          {EMPLOYEE_SUBMENUS.map((menu) => (
            <VStack
              key={menu.key}
              as={"button"}
              textAlign={"left"}
              gap={3}
              p={4}
              rounded={radii.container}
              bg={"bg.body"}
              cursor={"pointer"}
              transition={"background-color 120ms ease"}
              _hover={{ bg: "bg.subtle" }}
              onClick={() => {
                toast.info(`Membuka ${menu.title} (${employee.id}) — demo`);
              }}
            >
              <Center
                boxSize={"36px"}
                rounded={"full"}
                bg={`${menu.colorPalette}.subtle`}
                color={`${menu.colorPalette}.fg`}
              >
                <AppIcon icon={menu.icon} />
              </Center>

              <VStack gap={1}>
                <P fontWeight={"semibold"}>{menu.title}</P>

                <P fontSize={"sm"} color={"fg.subtle"}>
                  {menu.description}
                </P>
              </VStack>
            </VStack>
          ))}
        </SimpleGrid>
      </AStack>
    </AppContentContainer>
  );
}
