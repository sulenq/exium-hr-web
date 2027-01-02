// src/features/hr/components/employee-submenus/education/education-item.tsx

import { P } from "@/design-system/components/typography/p/p";
import { SubmenuListItem } from "@/features/hr/components/employee-submenus/submenu-shared";
import type { EducationItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const EducationItem = (props: EducationItemProps) => {
  // Props
  const { education } = props;

  // Derived Values
  const description = [
    education.periodLabel,
    education.gpa ? `IPK ${education.gpa}` : undefined,
    education.city,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <SubmenuListItem
      title={education.institution}
      meta={education.major}
      description={description}
      right={
        <P
          fontSize={"sm"}
          fontWeight={"semibold"}
          color={"fg.muted"}
          whiteSpace={"nowrap"}
        >
          {education.level}
        </P>
      }
    />
  );
};
