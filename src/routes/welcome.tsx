// src/routes/welcome.tsx

import { Logo } from "@/design-system/components/branding/logo/logo";
import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { NavLink } from "@/design-system/components/navigation/link/link";
import { P } from "@/design-system/components/typography/p/p";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { t } from "@/shared/libs/i18n";
import { BuildingsIcon, UserIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/welcome")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <EssAppShell canAccessHr={true}>
      <VStack
        w={"full"}
        h={"full"}
        minH={"full"}
        justify={"center"}
        align={"center"}
        p={{ base: 4, md: 6 }}
        gap={6}
      >
        <VStack align={"center"} gap={4}>
          <Logo boxSize={20} />

          <P fontSize={"xl"} fontWeight={"medium"} textAlign={"center"}>
            {t["welcome.subtitle"]()}
          </P>
        </VStack>

        <HStack gap={3} flexWrap={"wrap"} justify={"center"}>
          <NavLink to={"/ess"} asChild={true}>
            <Button variant={"outline"}>
              <AppIcon icon={UserIcon} />
              {"Portal Karyawan"}
            </Button>
          </NavLink>

          <NavLink to={"/hr"} asChild={true}>
            <Button variant={"outline"}>
              <AppIcon icon={BuildingsIcon} />
              {"HR Admin"}
            </Button>
          </NavLink>
        </HStack>
      </VStack>
    </EssAppShell>
  );
}
