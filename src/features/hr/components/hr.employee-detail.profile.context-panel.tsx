// src/features/hr/components/hr.employee-detail.profile.context-panel.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import type {
  HrEmployeeDetailProfileContextPanelProps,
  HrEmployeeProfileSection,
} from "@/features/hr/types/hr-employee-detail.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { DUMMY_EMPLOYEE_PROFILES } from "@/shared/constants/dummy-data/hr/employees/profiles.dummy";
import {
  BankIcon,
  ClockUserIcon,
  GraduationCapIcon,
  IdentificationCardIcon,
  MapPinIcon,
  PencilSimpleIcon,
  PhoneIcon,
  UserIcon,
} from "@phosphor-icons/react";

export const HrEmployeeDetailProfileContextPanel = (
  props: HrEmployeeDetailProfileContextPanelProps,
) => {
  // Props
  const { employee } = props;

  // Derived Values
  const profile =
    DUMMY_EMPLOYEE_PROFILES[employee.id] ?? DUMMY_EMPLOYEE_PROFILES["emp-1"];

  const sections: HrEmployeeProfileSection[] = [
    {
      key: "personal",
      title: "Identitas Pribadi",
      icon: UserIcon,
      fields: profile.personal,
    },
    {
      key: "identity",
      title: "Dokumen & Nomor Identitas",
      icon: IdentificationCardIcon,
      fields: profile.identity,
    },
    {
      key: "contact",
      title: "Kontak & Komunikasi",
      icon: PhoneIcon,
      fields: profile.contact,
    },
    {
      key: "address",
      title: "Alamat & Domisili",
      icon: MapPinIcon,
      fields: profile.address,
    },
    {
      key: "bank",
      title: "Rekening Bank & Payroll",
      icon: BankIcon,
      fields: profile.bank,
    },
    {
      key: "education",
      title: "Pendidikan & Fisik",
      icon: GraduationCapIcon,
      fields: profile.educationAndPhysical,
    },
    {
      key: "metadata",
      title: "Informasi Sistem",
      icon: ClockUserIcon,
      fields: profile.metadata,
    },
  ];

  return (
    <>
      <ContextPanel.Header>
        <P fontWeight={"semibold"} lineClamp={1}>
          {"Profil & Biodata"}
        </P>
      </ContextPanel.Header>

      <ContextPanel.Body>
        <VStack gap={4} w={"full"}>
          <HStack gap={3} align={"center"} w={"full"}>
            <Center
              boxSize={"40px"}
              rounded={"full"}
              bg={"blue.subtle"}
              color={"blue.fg"}
              flexShrink={0}
            >
              <AppIcon icon={UserIcon} />
            </Center>

            <VStack flex={1} minW={0} gap={1}>
              <HStack gap={2} align={"center"} flexWrap={"wrap"}>
                <P fontWeight={"semibold"} lineClamp={1}>
                  {employee.name}
                </P>

                <Badge variant={"subtle"} colorPalette={employee.colorPalette}>
                  {employee.status}
                </Badge>
              </HStack>

              <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
                {`${employee.nip} • ${employee.role}`}
              </P>
            </VStack>
          </HStack>

          {sections.map((section) => (
            <DetailSectionCard
              key={section.key}
              title={section.title}
              icon={section.icon}
              fields={section.fields}
            />
          ))}
        </VStack>
      </ContextPanel.Body>

      <ContextPanel.Footer>
        <Button
          primary={true}
          w={"full"}
          onClick={() => {
            toast.info(`Edit biodata ${employee.name} — demo`);
          }}
        >
          <AppIcon icon={PencilSimpleIcon} />
          {"Edit Biodata"}
        </Button>
      </ContextPanel.Footer>
    </>
  );
};
