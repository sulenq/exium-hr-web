// src/routes/hr/employees/index.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon, UsersIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const EMPLOYEE_STATS = [
  { label: "Total Karyawan", value: "128", helper: "Aktif di seluruh cabang" },
  { label: "Karyawan Tetap", value: "94", helper: "PKWTT" },
  { label: "Kontrak & Magang", value: "34", helper: "PKWT & Internship" },
] as const;

const EMPLOYEE_ITEMS = [
  {
    id: "emp-1",
    nip: "EXM-2024-0101",
    name: "Alya Putri Rahma",
    role: "HR Manager",
    department: "People Operations",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-2",
    nip: "EXM-2024-0108",
    name: "Budi Santoso",
    role: "Payroll Specialist",
    department: "Finance & Payroll",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "emp-3",
    nip: "EXM-2025-0214",
    name: "Citra Lestari",
    role: "Operations Supervisor",
    department: "Operasional",
    status: "Cuti",
    colorPalette: "orange",
  },
  {
    id: "emp-4",
    nip: "EXM-2026-0302",
    name: "Dimas Saputra",
    role: "Software Engineer",
    department: "Teknologi",
    status: "Masa Percobaan",
    colorPalette: "blue",
  },
] as const;

export const Route = createFileRoute("/hr/employees/")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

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
            <Heading size={"xl"}>{"Direktori Karyawan"}</Heading>

            <P color={"fg.muted"}>
              {"Kelola data induk, jabatan, divisi, dan status kepegawaian."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Tambah Karyawan"}
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {EMPLOYEE_STATS.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {item.label}
              </P>

              <Heading size={"lg"}>{item.value}</Heading>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {item.helper}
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
              <AppIcon icon={UsersIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Daftar Karyawan"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {EMPLOYEE_ITEMS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <HStack gap={3} align={"center"} minW={"220px"}>
                    <Avatar
                      name={item.name}
                      size={"sm"}
                      colorPalette={colorPalette}
                      flexShrink={0}
                    />

                    <VStack>
                      <P fontWeight={"medium"}>{item.name}</P>

                      <P fontSize={"xs"} color={"fg.subtle"}>
                        {item.nip}
                      </P>
                    </VStack>
                  </HStack>

                  <VStack minW={"180px"}>
                    <P fontSize={"sm"}>{item.role}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.department}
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
