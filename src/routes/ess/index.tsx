// src/routes/ess/index.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import {
  AnnouncementsSpotIcon,
  AttendanceSpotIcon,
  BusinessTripSpotIcon,
  DocumentsSpotIcon,
  LeaveSpotIcon,
  OvertimeSpotIcon,
  PatrolSpotIcon,
  PayslipSpotIcon,
  ProfileSpotIcon,
  ReimbursementSpotIcon,
  ScheduleSpotIcon,
  ShiftSwapSpotIcon,
  TaxDocumentsSpotIcon,
} from "@/features/ess/components/ess-service-icons";
import type { EssServiceItem } from "@/features/ess/types/ess-service.type";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

const ESS_SERVICES: readonly EssServiceItem[] = [
  {
    id: "attendance",
    icon: AttendanceSpotIcon,
    title: "Presensi",
    subtitle: "Clock-in harian",
    to: "/ess/attendance",
  },
  {
    id: "patrol",
    icon: PatrolSpotIcon,
    title: "Patroli",
    subtitle: "Scan checkpoint",
    to: "/ess/patrol",
  },
  {
    id: "schedules",
    icon: ScheduleSpotIcon,
    title: "Jadwal",
    subtitle: "Shift & kalender",
    to: "/ess/schedules",
  },
  {
    id: "leave",
    icon: LeaveSpotIcon,
    title: "Cuti & Izin",
    subtitle: "Ajukan libur",
    to: "/ess/requests/leave",
  },
  {
    id: "overtime",
    icon: OvertimeSpotIcon,
    title: "Lembur",
    subtitle: "Jam tambahan",
    to: "/ess/requests/overtime",
  },
  {
    id: "shift-swap",
    icon: ShiftSwapSpotIcon,
    title: "Tukar Shift",
    subtitle: "Ganti jadwal",
    to: "/ess/requests/shift-swap",
  },
  {
    id: "reimbursements",
    icon: ReimbursementSpotIcon,
    title: "Reimbursement",
    subtitle: "Klaim biaya",
    to: "/ess/reimbursements",
  },
  {
    id: "business-trips",
    icon: BusinessTripSpotIcon,
    title: "Dinas",
    subtitle: "Perjalanan kerja",
    to: "/ess/business-trips",
  },
  {
    id: "payslips",
    icon: PayslipSpotIcon,
    title: "Slip Gaji",
    subtitle: "Rincian payroll",
    to: "/ess/payslips",
  },
  {
    id: "tax-documents",
    icon: TaxDocumentsSpotIcon,
    title: "BPJS & Pajak",
    subtitle: "Iuran & 1721-A1",
    to: "/ess/tax-documents",
  },
  {
    id: "documents",
    icon: DocumentsSpotIcon,
    title: "Dokumen",
    subtitle: "Arsip pribadi",
    to: "/ess/documents",
  },
  {
    id: "announcements",
    icon: AnnouncementsSpotIcon,
    title: "Pengumuman",
    subtitle: "Info perusahaan",
    to: "/ess/announcements",
  },
  {
    id: "profile",
    icon: ProfileSpotIcon,
    title: "Profil",
    subtitle: "Data diri",
    to: "/ess/profile",
  },
];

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
          {ESS_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <VStack
                key={item.id}
                as={"button"}
                align={"center"}
                justify={"start"}
                gap={2}
                px={3}
                py={4}
                rounded={radii.container}
                bg={"bg.subtle"}
                cursor={"pointer"}
                transition={"background-color 120ms ease, transform 120ms ease"}
                _hover={{ bg: "bg.muted" }}
                _active={{ transform: "scale(0.98)" }}
                onClick={() => {
                  void navigate({ to: item.to });
                }}
              >
                <Icon size={48} />

                <VStack align={"center"}>
                  <P
                    fontSize={"sm"}
                    fontWeight={"semibold"}
                    textAlign={"center"}
                    lineClamp={1}
                  >
                    {item.title}
                  </P>
                  <P
                    fontSize={"xs"}
                    color={"fg.subtle"}
                    textAlign={"center"}
                    lineClamp={1}
                  >
                    {item.subtitle}
                  </P>
                </VStack>
              </VStack>
            );
          })}
        </SimpleGrid>
      </AppContentContainer>
    </EssAppShell>
  );
}
