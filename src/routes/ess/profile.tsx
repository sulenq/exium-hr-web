// src/routes/ess/profile.tsx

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
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { UserIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const PROFILE_FIELDS = [
  { label: "NIP", value: "EXM-2024-0142" },
  { label: "Jabatan", value: "HR Specialist" },
  { label: "Divisi / Unit", value: "People Operations" },
  { label: "Status Karyawan", value: "Tetap (PKWTT)" },
  { label: "Tanggal Bergabung", value: "12 Januari 2024" },
  { label: "Lokasi Kerja", value: "Kantor Pusat" },
] as const;

export const Route = createFileRoute("/ess/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Hooks
  const { user } = useAuthSession();

  // Derived Values
  const displayName = user?.name || "Karyawan Demo";
  const displayEmail = user?.email || "demo@exium.id";

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Profil Saya"}
          description={"Informasi akun dan data kepegawaian Anda."}
        />

        <VStack
          gap={5}
          p={5}
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
        >
          <HStack gap={4} align={"center"} flexWrap={"wrap"}>
            <Avatar
              name={displayName}
              size={"xl"}
              colorPalette={colorPalette}
              flexShrink={0}
            />

            <VStack gap={1}>
              <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                <Heading size={"md"}>{displayName}</Heading>

                <Badge variant={"subtle"} colorPalette={"green"}>
                  {"Aktif"}
                </Badge>
              </HStack>

              <P fontSize={"sm"} color={"fg.muted"}>
                {displayEmail}
              </P>
            </VStack>
          </HStack>

          <Separator />

          <HStack gap={2} align={"center"}>
            <AppIcon icon={UserIcon} color={"fg.muted"} />

            <P fontWeight={"semibold"}>{"Data Kepegawaian (dummy)"}</P>
          </HStack>

          <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4} w={"full"}>
            {PROFILE_FIELDS.map((field) => (
              <VStack key={field.label} gap={1}>
                <P fontSize={"xs"} color={"fg.subtle"}>
                  {field.label}
                </P>

                <P fontWeight={"medium"}>{field.value}</P>
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
