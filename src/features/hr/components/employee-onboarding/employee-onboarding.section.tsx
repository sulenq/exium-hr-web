// src/features/hr/components/employee-onboarding/employee-onboarding.section.tsx

import { Container } from "@/design-system/components/layout/container/container";
import { P } from "@/design-system/components/typography/p/p";
import type { EmployeeOnboardingSectionProps } from "@/features/hr/types/employee-submenus.type";

/**
 * Settings NavModal-style field group card (`bg.body` inside `bg.canvas`).
 */
export const EmployeeOnboardingSection = (
  props: EmployeeOnboardingSectionProps,
) => {
  // Props
  const { title, children } = props;

  return (
    <Container.Root gap={2}>
      <P fontSize={"sm"} fontWeight={"semibold"} color={"fg.muted"} mx={4}>
        {title}
      </P>

      <Container.Body p={4}>{children}</Container.Body>
    </Container.Root>
  );
};

