// src/features/hr/components/employee-edit/employee-edit.section.tsx

import { Container } from "@/design-system/components/layout/container/container";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { EmployeeEditSectionProps } from "@/features/hr/types/employee-edit.type";

export const EmployeeEditSection = (props: EmployeeEditSectionProps) => {
  // Props
  const { title, children } = props;

  // Stores
  const radii = useThemeRadii();

  return (
    <Container.Root gap={2}>
      <P fontSize={"sm"} color={"fg.subtle"} mx={4}>
        {title}
      </P>

      <Container.Body p={0} bg={"transparent"} rounded={"none"}>
        <VStack gap={4} p={4} bg={"bg.subtle"} rounded={radii.container}>
          {children}
        </VStack>
      </Container.Body>
    </Container.Root>
  );
};
