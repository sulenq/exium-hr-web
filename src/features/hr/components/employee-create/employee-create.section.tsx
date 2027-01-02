// src/features/hr/components/employee-create/employee-create.section.tsx

import { Field } from "@/design-system/components/input/field/field";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import {
  EMPLOYEE_FORM_LABEL_COLOR,
  EMPLOYEE_FORM_LABEL_FONT_WEIGHT,
  EMPLOYEE_FORM_LABEL_WIDTH,
} from "@/features/hr/constants/employee-form.constant";
import type {
  EmployeeCreateRowProps,
  EmployeeCreateSectionProps,
} from "@/features/hr/types/employee-create.type";

export const EmployeeCreateSection = (props: EmployeeCreateSectionProps) => {
  // Props
  const { title, children } = props;

  return (
    <Container.Root gap={2}>
      <P fontSize={"sm"} fontWeight={"medium"} color={"fg.subtle"} mx={4}>
        {title}
      </P>

      <Container.Body p={0}>{children}</Container.Body>
    </Container.Root>
  );
};

export const EmployeeCreateRow = (props: EmployeeCreateRowProps) => {
  // Props
  const { label, errorText, stacked = false, children } = props;

  if (stacked) {
    return (
      <VStack gap={2} px={4} py={3} w={"full"}>
        <P
          fontWeight={EMPLOYEE_FORM_LABEL_FONT_WEIGHT}
          color={EMPLOYEE_FORM_LABEL_COLOR}
        >
          {label}
        </P>

        <Field
          variant={"default"}
          invalid={Boolean(errorText)}
          errorText={errorText}
          w={"full"}
        >
          {children}
        </Field>
      </VStack>
    );
  }

  return (
    <HStack
      flexDir={{ base: "column", sm: "row" }}
      align={{ base: "stretch", sm: "center" }}
      gap={{ base: 2, sm: 4 }}
      px={4}
      py={3}
      w={"full"}
    >
      <P
        fontWeight={EMPLOYEE_FORM_LABEL_FONT_WEIGHT}
        color={EMPLOYEE_FORM_LABEL_COLOR}
        flexShrink={0}
        w={{ sm: EMPLOYEE_FORM_LABEL_WIDTH }}
      >
        {label}
      </P>

      <Field
        variant={"default"}
        invalid={Boolean(errorText)}
        errorText={errorText}
        flex={1}
        minW={0}
        w={"full"}
      >
        {children}
      </Field>
    </HStack>
  );
};
