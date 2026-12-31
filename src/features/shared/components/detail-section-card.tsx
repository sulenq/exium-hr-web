// src/features/shared/components/detail-section-card.tsx

import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { DetailSectionCardProps } from "@/features/shared/types/detail-section-card.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { Fragment } from "react";

export const DetailSectionCard = (props: DetailSectionCardProps) => {
  // Props
  const { title, subtitle, icon, badge, fields, bg = "bg.subtle" } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <VStack gap={2} w={"full"}>
      <HStack
        gap={2}
        px={4}
        align={"center"}
        justify={"space-between"}
        w={"full"}
      >
        <HStack gap={2} align={"center"} flex={1} minW={0}>
          {icon && (
            <AppIcon
              icon={icon}
              size={"sm"}
              color={"fg.muted"}
              flexShrink={0}
            />
          )}

          <VStack flex={1} minW={0}>
            <P
              fontSize={"sm"}
              fontWeight={"medium"}
              color={"fg.muted"}
              wordBreak={"break-word"}
            >
              {title}
            </P>

            {subtitle && (
              <P fontSize={"sm"} color={"fg.subtle"} wordBreak={"break-word"}>
                {subtitle}
              </P>
            )}
          </VStack>
        </HStack>

        {badge}
      </HStack>

      {!isEmptyArray([...fields]) && (
        <Container.Root rounded={radii.container} bg={bg} overflow={"clip"}>
          <Container.Body p={0} bg={"transparent"} rounded={0}>
            {fields.map((field, idx) => (
              <Fragment key={`${title}-${field.label}`}>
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
        </Container.Root>
      )}
    </VStack>
  );
};
