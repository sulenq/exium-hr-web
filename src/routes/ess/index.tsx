// src/routes/ess/index.tsx

import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  AirplaneTakeoffIcon,
  ArrowsLeftRightIcon,
  CalendarCheckIcon,
  CalendarDotsIcon,
  ClockCountdownIcon,
  FileTextIcon,
  FilesIcon,
  FingerprintIcon,
  MegaphoneIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  UserIcon,
  WalletIcon,
} from "@phosphor-icons/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

const ESS_SERVICES = [
  {
    icon: FingerprintIcon,
    title: "Presensi",
    to: "/ess/attendance",
    colorPalette: "blue",
  },
  {
    icon: ShieldCheckIcon,
    title: "Patroli",
    to: "/ess/patrol",
    colorPalette: "teal",
  },
  {
    icon: CalendarDotsIcon,
    title: "Jadwal",
    to: "/ess/schedules",
    colorPalette: "purple",
  },
  {
    icon: CalendarCheckIcon,
    title: "Cuti & Izin",
    to: "/ess/requests/leave",
    colorPalette: "green",
  },
  {
    icon: ClockCountdownIcon,
    title: "Lembur",
    to: "/ess/requests/overtime",
    colorPalette: "orange",
  },
  {
    icon: ArrowsLeftRightIcon,
    title: "Tukar Shift",
    to: "/ess/requests/shift-swap",
    colorPalette: "cyan",
  },
  {
    icon: WalletIcon,
    title: "Reimbursement",
    to: "/ess/reimbursements",
    colorPalette: "pink",
  },
  {
    icon: AirplaneTakeoffIcon,
    title: "Dinas",
    to: "/ess/business-trips",
    colorPalette: "indigo",
  },
  {
    icon: ReceiptIcon,
    title: "Slip Gaji",
    to: "/ess/payslips",
    colorPalette: "jade",
  },
  {
    icon: FileTextIcon,
    title: "BPJS & Pajak",
    to: "/ess/tax-documents",
    colorPalette: "yellow",
  },
  {
    icon: FilesIcon,
    title: "Dokumen",
    to: "/ess/documents",
    colorPalette: "sky",
  },
  {
    icon: MegaphoneIcon,
    title: "Pengumuman",
    to: "/ess/announcements",
    colorPalette: "red",
  },
  {
    icon: UserIcon,
    title: "Profil",
    to: "/ess/profile",
    colorPalette: "neutral",
  },
] as const;

export const Route = createFileRoute("/ess/")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { user } = useAuthSession();
  const navigate = useNavigate();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
          description={"Akses cepat seluruh layanan mandiri karyawan."}
        />

        <SimpleGrid
          columns={{ base: 3, sm: 4, md: 5, lg: 6 }}
          gap={3}
          w={"full"}
        >
          {ESS_SERVICES.map((item) => (
            <VStack
              key={item.to}
              as={"button"}
              align={"center"}
              justify={"start"}
              gap={2}
              p={4}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
              cursor={"pointer"}
              transition={"background-color 120ms ease"}
              _hover={{ bg: "bg.subtle" }}
              onClick={() => {
                void navigate({ to: item.to });
              }}
            >
              <Center
                boxSize={"44px"}
                rounded={radii.component}
                bg={`${item.colorPalette}.subtle`}
                color={`${item.colorPalette}.fg`}
                flexShrink={0}
              >
                <AppIcon icon={item.icon} weight={"duotone"} />
              </Center>

              <P
                fontSize={"xs"}
                fontWeight={"medium"}
                textAlign={"center"}
                lineClamp={2}
              >
                {item.title}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
      </AppContentContainer>
    </EssAppShell>
  );
}
