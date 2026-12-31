// src/routes/sign-in.tsx

import {
  AnimatedBlobBackground,
  AnimatedGlassPillarsBackground,
} from "@/design-system/components/background/animated-background";
import { BrandWatermark } from "@/design-system/components/branding/brand-watermark/brand-watermark";
import { Logo } from "@/design-system/components/branding/logo/logo";
import { ColorModeToggleButton } from "@/design-system/components/button/color-mode/color-mode";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Image } from "@/design-system/components/media/image/image";
import { useIsSmallViewport } from "@/design-system/hooks/use-is-small-viewport";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { SigninForm } from "@/features/auth/components/ui/signin.form";
import { PATH_CONFIG } from "@/shared/constants/paths";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";

const SIGNIN_COVER_IMAGE_URL = `${PATH_CONFIG.images}/signin-cover.jpg`;

export const Route = createFileRoute("/sign-in")({
  component: SignInPage,
});

export function SignInPage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const isSmallViewport = useIsSmallViewport();

  // Refs
  const pageRef = useRef<HTMLDivElement>(null);

  // States
  const [cursorX, setCursorX] = useState<number>(0.5);

  // Handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = pageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    setCursorX(Math.max(0, Math.min(1, x)));
  };

  return (
    <VStack
      ref={pageRef}
      pos={"relative"}
      w={"full"}
      h={"100dvh"}
      p={{ base: 3, md: 6 }}
      overflowY={"auto"}
      overflowX={"hidden"}
      bg={"bg.canvas"}
      onMouseMove={handleMouseMove}
    >
      {/* Animated background behind the sign-in card */}
      <AnimatedBlobBackground
        pos={"fixed"}
        inset={0}
        zIndex={0}
        pointerEvents={"none"}
      />

      <AnimatedGlassPillarsBackground
        cursorX={cursorX}
        pos={"fixed"}
        inset={0}
        zIndex={1}
        pointerEvents={"none"}
      />

      {/* Sign-in card */}
      <VStack
        pos={"relative"}
        zIndex={2}
        flex={1}
        w={"full"}
        maxW={"1200px"}
        maxH={{ base: "none", md: "720px" }}
        bg={"bg.body"}
        shadow={"lg"}
        m={"auto"}
        rounded={radii.container}
        overflow={"hidden"}
      >
        <SimpleGrid
          columns={[1, null, 2]}
          flex={1}
          w={"full"}
          h={"full"}
          p={2}
          gap={4}
          overflowY={"auto"}
        >
          <VStack
            p={{ base: 4, md: 6 }}
            gap={8}
            justify={"space-between"}
            rounded={radii.container}
            overflowY={"auto"}
          >
            <HStack justify={"center"} w={"full"}>
              <Logo />
            </HStack>

            <VStack w={"full"} maxW={"380px"} mx={"auto"}>
              <SigninForm />
            </VStack>

            <HStack align={"center"} justify={"center"} gap={3} w={"full"}>
              <BrandWatermark color={"fg.muted"} textAlign={"center"} />

              <ColorModeToggleButton size={"xs"} variant={"ghost"} />
            </HStack>
          </VStack>

          {!isSmallViewport && (
            <Box
              w={"full"}
              h={"full"}
              minH={"480px"}
              rounded={radii.component}
              overflow={"clip"}
              bg={"bg.subtle"}
            >
              <Image
                src={SIGNIN_COVER_IMAGE_URL}
                alt={"Workspace cover"}
                w={"full"}
                h={"full"}
                objectFit={"cover"}
              />
            </Box>
          )}
        </SimpleGrid>
      </VStack>
    </VStack>
  );
}
