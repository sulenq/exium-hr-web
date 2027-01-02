// src/features/shared/components/detail-section-card.tsx

import { ClipboardButton } from "@/design-system/components/data-display/clipboard/clipboard-button";
import { MaskedText } from "@/design-system/components/data-display/masked-text/masked-text";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  Container,
  useContainerContext,
} from "@/design-system/components/layout/container/container";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { P } from "@/design-system/components/typography/p/p";
import type {
  DetailSectionCardProps,
  DetailSectionFieldsProps,
} from "@/features/shared/types/detail-section-card.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { Fragment } from "react";

const STACK_BREAKPOINT_PX = 320;

const DetailSectionFields = (props: DetailSectionFieldsProps) => {
  // Props
  const { title, fields, bg } = props;

  // Contexts
  const { dimension, isValidDimension } = useContainerContext();

  // Derived Values
  const isStacked = isValidDimension && dimension.width < STACK_BREAKPOINT_PX;

  return (
    <Container.Body p={0} bg={bg} rounded={"none"}>
      {fields.map((field, idx) => (
        <Fragment key={`${title}-${field.label}`}>
          {idx > 0 && <Separator borderColor={"border.subtle"} />}

          <HStack
            flexDir={isStacked ? "column" : "row"}
            justify={isStacked ? undefined : "space-between"}
            align={isStacked ? "stretch" : "center"}
            gap={isStacked ? 1 : 3}
            px={3}
            py={3}
            w={"full"}
          >
            <P
              color={"fg.muted"}
              flexShrink={isStacked ? undefined : 0}
              maxW={isStacked ? undefined : "45%"}
            >
              {field.label}
            </P>

            <HStack
              flex={isStacked ? undefined : 1}
              minW={0}
              w={isStacked ? "full" : undefined}
              justify={isStacked ? "space-between" : "flex-end"}
              align={"center"}
              gap={2}
            >
              {field.masked && (
                <MaskedText
                  value={field.value}
                  maskLength={12}
                  w={isStacked ? "full" : "auto"}
                  justifyContent={isStacked ? "space-between" : "flex-end"}
                  withCopy={Boolean(field.copyable)}
                  copyLabel={`Salin ${field.label}`}
                />
              )}

              {!field.masked && (
                <P
                  fontWeight={"medium"}
                  fontVariantNumeric={"tabular-nums"}
                  fontFamily={field.mono ? "mono" : undefined}
                  textAlign={isStacked ? "left" : "right"}
                  wordBreak={"break-word"}
                >
                  {field.value}
                </P>
              )}

              {!field.masked && field.copyable && (
                <ClipboardButton
                  value={field.value}
                  h={"auto"}
                  minW={"auto"}
                  p={0}
                  flexShrink={0}
                  aria-label={`Salin ${field.label}`}
                />
              )}
            </HStack>
          </HStack>
        </Fragment>
      ))}
    </Container.Body>
  );
};

export const DetailSectionCard = (props: DetailSectionCardProps) => {
  // Props
  const { title, icon, badge, fields, bg = "transparent" } = props;

  return (
    <Container.Root withContext={true} px={4} gap={2}>
      <HStack
        gap={2}
        px={3}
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
        <DetailSectionFields title={title} fields={fields} bg={bg} />
      )}
    </Container.Root>
  );
};
