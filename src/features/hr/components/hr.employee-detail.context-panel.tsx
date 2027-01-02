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
import { Tooltip } from "@/design-system/components/overlay/tooltip/tooltip";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { UserIdCard } from "@/features/auth/components/ui/user-id-card";
import { EmployeeEditModal } from "@/features/hr/components/employee-edit.modal";
import { HrEmployeeDetailSubmenuRouter } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-router";
import { HrEmployeeDetailProfileContextPanel } from "@/features/hr/components/hr.employee-detail.profile.context-panel";
import { EMPLOYEE_SUBMENU_GROUPS } from "@/features/hr/constants/hr-employee-submenus.constant";
import type {
  HrEmployeeDetailContextPanelProps,
  HrEmployeeDetailSubmenuContextPanelProps,
} from "@/features/hr/types/hr-employee-detail.type";
import { CaretRightIcon, PencilSimpleIcon } from "@phosphor-icons/react";

export const HrEmployeeDetailContextPanel = (
  props: HrEmployeeDetailContextPanelProps,
) => {
  // Props
  const { employee, employeeRecord, onSelectMenu } = props;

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
        <ContextPanel.Title>{"Detail Karyawan"}</ContextPanel.Title>
      </ContextPanel.Header>

      <ContextPanel.Body p={0}>
        <VStack gap={6} w={"full"}>
          <VStack align={"center"} gap={4} w={"full"} px={4} pt={4}>
            <UserIdCard
              maxW={"220px"}
              user={idCardUser}
              subtitle={`${employee.role} • ${employee.department}`}
              badge={
                <Badge variant={"subtle"} colorPalette={employee.colorPalette}>
                  {employee.status}
                </Badge>
              }
            />

            <P fontSize={"sm"} color={"fg.subtle"} textAlign={"center"}>
              {`${employee.nip} • ${employee.branch}`}
            </P>

            {employeeRecord && (
              <EmployeeEditModal
                modalKey={`hr-employee-detail-edit-${employee.id}`}
                employee={employeeRecord}
              >
                <Button primary={true} variant={"ghost"}>
                  <AppIcon icon={PencilSimpleIcon} />
                  {"Edit"}
                </Button>
              </EmployeeEditModal>
            )}
          </VStack>

          {EMPLOYEE_SUBMENU_GROUPS.map((group) => (
            <VStack key={group.key} w={"full"}>
              <P
                px={4}
                fontSize={"sm"}
                fontWeight={"medium"}
                color={"fg.muted"}
                lineClamp={1}
              >
                {group.title}
              </P>

              <VStack gap={1} w={"full"} p={2}>
                {group.items.map((menu) => (
                  <Tooltip
                    key={menu.key}
                    positioning={{ placement: "right" }}
                    content={
                      <VStack gap={0.5} align={"start"} maxW={"240px"}>
                        <P fontSize={"sm"} color={"inherit"}>
                          {menu.title}
                        </P>

                        <P fontSize={"xs"} color={"inherit"} opacity={0.8}>
                          {menu.description}
                        </P>
                      </VStack>
                    }
                  >
                    <HStack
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
                              employeeRecord={employeeRecord}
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
                        // bg={`${menu.colorPalette}.subtle`}
                        color={`${menu.colorPalette}.fg`}
                        flexShrink={0}
                      >
                        <AppIcon icon={menu.icon} weight={"fill"} />
                      </Center>

                      <P
                        flex={1}
                        minW={0}
                        fontWeight={"medium"}
                        lineClamp={1}
                        noTooltip={true}
                      >
                        {menu.title}
                      </P>

                      <AppIcon
                        icon={CaretRightIcon}
                        color={"fg.subtle"}
                        flexShrink={0}
                      />
                    </HStack>
                  </Tooltip>
                ))}
              </VStack>
            </VStack>
          ))}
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

  return (
    <>
      <ContextPanel.Header>
        <ContextPanel.Title>{menu.title}</ContextPanel.Title>
      </ContextPanel.Header>

      <HrEmployeeDetailSubmenuRouter employee={employee} menu={menu} />
    </>
  );
};
