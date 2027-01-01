// src/features/hr/components/hr.employee-detail.profile.context-panel.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { ContextPanel } from "@/design-system/components/overlay/context-panel/context-panel";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useEmployeeSectionQuery } from "@/features/hr/hooks/use-employees.query";
import type {
  HrEmployeeDetailProfileContextPanelProps,
  HrEmployeeProfileSection,
} from "@/features/hr/types/hr-employee-detail.type";
import { DetailSectionCard } from "@/features/shared/components/detail-section-card";
import { PencilSimpleIcon, UserIcon } from "@phosphor-icons/react";

const SENSITIVE_PROFILE_LABELS = new Set([
  "NIK (KTP)",
  "No. Kartu Keluarga",
  "NPWP",
  "No. BPJS Kesehatan",
  "No. BPJS Ketenagakerjaan",
  "Nomor Rekening",
]);

function maskSensitiveFields(fields: HrEmployeeProfileSection["fields"]) {
  return fields.map((field) =>
    SENSITIVE_PROFILE_LABELS.has(field.label) && field.value !== "-"
      ? { ...field, masked: true }
      : field,
  );
}

export const HrEmployeeDetailProfileContextPanel = (
  props: HrEmployeeDetailProfileContextPanelProps,
) => {
  // Props
  const { employee, onEdit } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { data, isLoading, isError, refetch } = useEmployeeSectionQuery(
    employee.id,
    "profile",
  );

  // Derived Values
  const profile = data?.profile;

  const sections: Omit<HrEmployeeProfileSection, "icon">[] = profile
    ? [
        {
          key: "personal",
          title: "Identitas Pribadi",
          fields: profile.personal,
        },
        {
          key: "identity",
          title: "Dokumen & Nomor Identitas",
          fields: maskSensitiveFields(profile.identity),
        },
        {
          key: "contact",
          title: "Kontak & Komunikasi",
          fields: profile.contact,
        },
        {
          key: "address",
          title: "Alamat & Domisili",
          fields: profile.address,
        },
        {
          key: "bank",
          title: "Rekening Bank & Payroll",
          fields: maskSensitiveFields(profile.bank),
        },
        {
          key: "education",
          title: "Pendidikan & Fisik",
          fields: profile.educationAndPhysical,
        },
        {
          key: "metadata",
          title: "Informasi Sistem",
          fields: profile.metadata,
        },
      ]
    : [];

  return (
    <>
      <ContextPanel.Header pl={{ base: 4, md: 2 }} pr={4}>
        <P fontWeight={"semibold"} lineClamp={1}>
          {"Profil & Biodata"}
        </P>
      </ContextPanel.Header>

      <ContextPanel.Body pl={{ base: 4, md: 0 }} pr={4} pt={2} pb={0}>
        <VStack gap={4} w={"full"}>
          <HStack
            gap={3}
            p={4}
            align={"center"}
            w={"full"}
            bg={"bg.body"}
            rounded={radii.container}
          >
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
                <P fontWeight={"medium"} lineClamp={1}>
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

          {isLoading && (
            <VStack gap={3} w={"full"}>
              <Skeleton h={"140px"} w={"full"} />

              <Skeleton h={"140px"} w={"full"} />
            </VStack>
          )}

          {!isLoading && isError && (
            <Center py={8} w={"full"}>
              <StateRetry
                title={"Gagal memuat Profil & Biodata"}
                description={"Terjadi kendala saat mengambil data biodata."}
                onRetry={() => {
                  void refetch();
                }}
              />
            </Center>
          )}

          {!isLoading && !isError && !profile && (
            <Center py={8} w={"full"}>
              <StateNoData
                icon={UserIcon}
                title={"Belum ada biodata"}
                description={"Profil & biodata karyawan belum dilengkapi."}
              />
            </Center>
          )}

          {!isLoading &&
            !isError &&
            sections.map((section) => (
              <DetailSectionCard
                key={section.key}
                title={section.title}
                fields={section.fields}
              />
            ))}
        </VStack>
      </ContextPanel.Body>

      {onEdit && (
        <ContextPanel.Footer
          borderTop={"none"}
          pl={{ base: 4, md: 0 }}
          pr={4}
          pt={4}
          pb={0}
        >
          <Button primary={true} w={"full"} onClick={onEdit}>
            <AppIcon icon={PencilSimpleIcon} />
            {"Edit Biodata"}
          </Button>
        </ContextPanel.Footer>
      )}
    </>
  );
};
