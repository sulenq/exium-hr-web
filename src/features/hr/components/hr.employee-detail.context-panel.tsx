// src/features/hr/components/hr.employee-detail.context-panel.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import {
  ContextPanel,
  useContextPanel,
} from "@/design-system/components/overlay/context-panel/context-panel";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { UserIdCard } from "@/features/auth/components/ui/user-id-card";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { EMPLOYEE_SUBMENUS } from "@/features/hr/constants/hr-employee-submenus.constant";
import type {
  HrEmployeeDetailContextPanelProps,
  HrEmployeeDetailSubmenuContextPanelProps,
} from "@/features/hr/types/hr-employee-detail.type";
import { CaretRightIcon, PencilSimpleIcon } from "@phosphor-icons/react";

export const HrEmployeeDetailContextPanel = (
  props: HrEmployeeDetailContextPanelProps,
) => {
  // Props
  const { employee, onSelectMenu } = props;

  // Contexts
  const { push } = useContextPanel();

  // Stores
  const radii = useThemeRadii();

  // Derived Values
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
    <>
      <ContextPanel.Header>
        <Heading lineClamp={1}>{"Detail Karyawan"}</Heading>
      </ContextPanel.Header>

      <ContextPanel.Body p={0}>
        <VStack gap={4} w={"full"}>
          <VStack align={"center"} gap={4} w={"full"} p={4}>
            <UserIdCard
              maxW={"200px"}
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

            <Button primary variant={"ghost"}>
              <AppIcon icon={PencilSimpleIcon} />
              Edit
            </Button>
          </VStack>

          <VStack gap={1} w={"full"} p={2}>
            <VStack gap={1} w={"full"}>
              {EMPLOYEE_SUBMENUS.map((menu) => (
                <HStack
                  key={menu.key}
                  as={"button"}
                  gap={3}
                  px={2}
                  py={2}
                  align={"center"}
                  w={"full"}
                  textAlign={"left"}
                  rounded={radii.component}
                  cursor={"pointer"}
                  transition={"background-color 120ms ease"}
                  _hover={{ bg: "bg.subtle" }}
                  onClick={() => {
                    if (onSelectMenu) {
                      onSelectMenu(menu.key);
                      return;
                    }
                    const urlParams = {
                      employee: employee.id,
                      section: menu.key,
                    };
                    if (menu.key === "profile") {
                      push(
                        <HrEmployeeDetailProfileContextPanel
                          employee={employee}
                        />,
                        { urlParams },
                      );
                      return;
                    }
                    push(
                      <HrEmployeeDetailSubmenuContextPanel
                        employee={employee}
                        menu={menu}
                      />,
                      { urlParams },
                    );
                  }}
                >
                  <Center
                    boxSize={"36px"}
                    rounded={"full"}
                    bg={`${menu.colorPalette}.subtle`}
                    color={`${menu.colorPalette}.fg`}
                    flexShrink={0}
                  >
                    <AppIcon icon={menu.icon} />
                  </Center>

                  <VStack flex={1} minW={0}>
                    <P fontWeight={"medium"} lineClamp={1}>
                      {menu.title}
                    </P>

                    <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                      {menu.description}
                    </P>
                  </VStack>

                  <AppIcon
                    icon={CaretRightIcon}
                    color={"fg.subtle"}
                    flexShrink={0}
                  />
                </HStack>
              ))}
            </VStack>
          </VStack>
        </VStack>
      </ContextPanel.Body>
    </>
  );
};

export const HrEmployeeDetailSubmenuContextPanel = (
  props: HrEmployeeDetailSubmenuContextPanelProps,
) => {
  // Props
  const { employee, menu } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <>
      <ContextPanel.Header>
        <P fontWeight={"semibold"} lineClamp={1}>
          {menu.title}
        </P>
      </ContextPanel.Header>

      <ContextPanel.Body>
        <VStack gap={4} w={"full"}>
          <HStack gap={3} align={"center"} w={"full"}>
            <Center
              boxSize={"40px"}
              rounded={"full"}
              bg={`${menu.colorPalette}.subtle`}
              color={`${menu.colorPalette}.fg`}
              flexShrink={0}
            >
              <AppIcon icon={menu.icon} />
            </Center>

            <VStack gap={0.5} minW={0}>
              <P fontWeight={"semibold"} lineClamp={1}>
                {employee.name}
              </P>

              <P fontSize={"xs"} color={"fg.subtle"} lineClamp={1}>
                {`${employee.nip} • ${employee.department}`}
              </P>
            </VStack>
          </HStack>

          <VStack
            gap={2}
            p={4}
            rounded={radii.container}
            bg={"bg.subtle"}
            w={"full"}
          >
            <P fontSize={"sm"} fontWeight={"medium"}>
              {menu.title}
            </P>

            <P fontSize={"sm"} color={"fg.muted"}>
              {menu.description}
            </P>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Konten detail modul ini akan terhubung ke API terkait."}
            </P>
          </VStack>
        </VStack>
      </ContextPanel.Body>
    </>
  );
};
