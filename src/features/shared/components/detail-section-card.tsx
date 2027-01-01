// src/features/shared/components/detail-section-card.tsx

import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { MaskedText } from "@/design-system/components/data-display/masked-text/masked-text";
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
  const { title, icon, badge, fields, bg = "transparent" } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <Container.Root gap={2}>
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

          <P
            fontSize={"sm"}
            fontWeight={"semibold"}
            color={"fg.muted"}
            lineClamp={1}
          >
            {title}
          </P>
        </HStack>

        {badge}
      </HStack>

      {!isEmptyArray([...fields]) && (
        <Container.Body
          p={0}
          bg={bg}
          borderWidth={"1px"}
          borderColor={"border.subtle"}
          rounded={radii.container}
        >
          {fields.map((field, idx) => (
            <Fragment key={`${title}-${field.label}`}>
              {idx > 0 && <Separator borderColor={"border.subtle"} />}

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

                  {field.masked && (
                    <MaskedText
                      value={field.value}
                      maskLength={12}
                      withCopy={Boolean(field.copyable)}
                      copyLabel={`Salin ${field.label}`}
                    />
                  )}

                  {!field.masked && (
                    <P
                      fontFamily={field.mono ? "mono" : undefined}
                      wordBreak={"break-word"}
                    >
                      {field.value}
                    </P>
                  )}
                </VStack>

                {!field.masked && field.copyable && (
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
      )}
    </Container.Root>
  );
};
