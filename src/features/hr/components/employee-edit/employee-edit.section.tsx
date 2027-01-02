// src/features/hr/components/employee-edit/employee-edit.section.tsx

import { Container } from "@/design-system/components/layout/container/container";
import { P } from "@/design-system/components/typography/p/p";
import type { EmployeeEditSectionProps } from "@/features/hr/types/employee-edit.type";

export const EmployeeEditSection = (props: EmployeeEditSectionProps) => {
  // Props
  const { title, children } = props;

  return (
    <Container.Root gap={2}>
      <P fontSize={"sm"} fontWeight={"medium"} color={"fg.subtle"} mx={4}>
        {title}
      </P>

      <Container.Body p={4}>{children}</Container.Body>
    </Container.Root>
  );
};
