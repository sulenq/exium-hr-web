// src/features/hr/components/hr.employee-detail.context-panel.tsx

import { Button } from "@/design-system/components/button/button/button";
import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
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
import { useEmployeeSectionQuery } from "@/features/hr/hooks/use-employees.query";
import type {
  HrEmployeeDetailContextPanelProps,
  HrEmployeeDetailSubmenuContextPanelProps,
} from "@/features/hr/types/hr-employee-detail.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { CaretRightIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import { Fragment } from "react";

export const HrEmployeeDetailContextPanel = (
  props: HrEmployeeDetailContextPanelProps,
) => {
  // Props
  const { employee, onSelectMenu, onEdit } = props;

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

            <P fontSize={"sm"} color={"fg.subtle"} textAlign={"center"}>
              {`${employee.nip} • ${employee.branch}`}
            </P>

            {onEdit && (
              <Button primary={true} variant={"ghost"} onClick={onEdit}>
                <AppIcon icon={PencilSimpleIcon} />
                {"Edit"}
              </Button>
            )}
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

  // Hooks
  const { data, isLoading, isError, refetch } = useEmployeeSectionQuery(
    employee.id,
    menu.key,
  );

  // Derived Values
  const summary = data?.summary ?? [];
  const items = data?.items ?? [];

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

            <VStack flex={1} minW={0} gap={1}>
              <P fontWeight={"medium"} lineClamp={1}>
                {employee.name}
              </P>

              <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                {`${employee.nip} • ${employee.department}`}
              </P>
            </VStack>
          </HStack>

          {isLoading && (
            <VStack gap={3} w={"full"}>
              <Skeleton h={"84px"} w={"full"} />

              <Skeleton h={"180px"} w={"full"} />
            </VStack>
          )}

          {!isLoading && isError && (
            <Center py={8} w={"full"}>
              <StateRetry
                title={`Gagal memuat ${menu.title}`}
                description={"Terjadi kendala saat mengambil data karyawan."}
                onRetry={() => {
                  void refetch();
                }}
              />
            </Center>
          )}

          {!isLoading && !isError && !isEmptyArray(summary) && (
            <SimpleGrid columns={2} gap={2} w={"full"}>
              {summary.map((metric) => (
                <VStack
                  key={metric.label}
                  gap={1}
                  p={4}
                  rounded={radii.container}
                  bg={"bg.subtle"}
                >
                  <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                    {metric.label}
                  </P>

                  <P
                    fontWeight={"medium"}
                    color={
                      metric.colorPalette
                        ? `${metric.colorPalette}.fg`
                        : undefined
                    }
                    lineClamp={1}
                  >
                    {metric.value}
                  </P>
                </VStack>
              ))}
            </SimpleGrid>
          )}

          {!isLoading && !isError && isEmptyArray(items) && (
            <Center py={8} w={"full"}>
              <StateNoData
                icon={menu.icon}
                title={`Belum ada data ${menu.title}`}
                description={menu.description}
              />
            </Center>
          )}

          {!isLoading && !isError && !isEmptyArray(items) && (
            <VStack gap={4} w={"full"}>
              {items.map((item) => (
                <Container.Root
                  key={item.id}
                  rounded={radii.container}
                  bg={"bg.subtle"}
                  overflow={"clip"}
                >
                  <Container.Header
                    gap={3}
                    align={"start"}
                    justify={"space-between"}
                  >
                    <VStack flex={1} minW={0} gap={1}>
                      <P fontWeight={"medium"} wordBreak={"break-word"}>
                        {item.title}
                      </P>

                      {item.subtitle && (
                        <P fontSize={"sm"} color={"fg.subtle"}>
                          {item.subtitle}
                        </P>
                      )}
                    </VStack>

                    {item.badgeLabel && (
                      <Badge
                        variant={"subtle"}
                        colorPalette={item.badgeColorPalette ?? "neutral"}
                        flexShrink={0}
                      >
                        {item.badgeLabel}
                      </Badge>
                    )}
                  </Container.Header>

                  {!isEmptyArray(item.fields) && (
                    <>
                      <Separator />

                      <Container.Body p={0} bg={"transparent"} rounded={0}>
                        {item.fields.map((field, idx) => (
                          <Fragment key={`${item.id}-${field.label}`}>
                            {idx > 0 && <Separator />}

                            <HStack
                              justify={"space-between"}
                              align={"center"}
                              gap={3}
                              px={4}
                              py={3}
                              w={"full"}
                            >
                              <VStack flex={1} minW={0} gap={1}>
                                <P fontSize={"sm"} color={"fg.subtle"}>
                                  {field.label}
                                </P>

                                <P
                                  fontFamily={field.mono ? "mono" : undefined}
                                  wordBreak={"break-word"}
                                >
                                  {field.value}
                                </P>
                              </VStack>

                              {field.copyable && (
                                <ClipboardButton
                                  value={field.value}
                                  flexShrink={0}
                                  aria-label={`Salin ${field.label}`}
                                />
                              )}
                            </HStack>
                          </Fragment>
                        ))}
                      </Container.Body>
                    </>
                  )}
                </Container.Root>
              ))}
            </VStack>
          )}
        </VStack>
      </ContextPanel.Body>
    </>
  );
};
