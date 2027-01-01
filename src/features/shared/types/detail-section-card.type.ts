// src/features/shared/types/detail-section-card.type.ts

import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

export type DetailSectionField = {
  label: string;
  value: string;
  mono?: boolean;
  copyable?: boolean;
  masked?: boolean;
};

export type DetailSectionCardProps = {
  title: string;
  icon?: Icon;
  badge?: ReactNode;
  fields: readonly DetailSectionField[];
  bg?: string;
};

export type DetailSectionFieldsProps = {
  title: string;
  fields: readonly DetailSectionField[];
  bg: string;
};
