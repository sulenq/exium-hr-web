// src/features/ess/pages/ess.profile.page.tsx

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
import { UserIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useEssProfileQuery } from "@/features/ess/hooks/use-ess.query";

export function EssProfilePage() {
  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Hooks
  const { user } = useAuthSession();
  const { data: profileFields = [] } = useEssProfileQuery();

  // Derived Values
  const displayName = user?.name || "Karyawan Demo";
  const displayEmail = user?.email || "demo@exium.id";

  return (
    <AppContentContainer>
      <PageTitle
        title={"Profil Saya"}
        description={"Informasi akun dan data kepegawaian Anda."}
      />

      <VStack gap={5} p={5} rounded={radii.container} bg={"bg.body"}>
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

          <P fontWeight={"semibold"}>{"Data Kepegawaian"}</P>
        </HStack>

        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {profileFields.map((field) => (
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
  );
}
