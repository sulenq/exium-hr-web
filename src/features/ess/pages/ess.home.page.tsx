// src/features/ess/pages/ess.home.page.tsx

import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AnimatedGrid } from "@/design-system/components/layout/grid/animated-grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { AttendanceQuickActionCard } from "@/features/ess/components/attendance-quick-action-card";
import {
  AnnouncementsSpotIcon,
  BusinessTripSpotIcon,
  CashAdvanceSpotIcon,
  DocumentsSpotIcon,
  LeaveSpotIcon,
  OvertimeSpotIcon,
  PatrolSpotIcon,
  PayslipSpotIcon,
  ReimbursementSpotIcon,
  ShiftSwapSpotIcon,
  TaxDocumentsSpotIcon,
} from "@/features/ess/components/ess-service-icons";
import type { EssServiceItem } from "@/features/ess/types/ess-service.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { useNavigate } from "@tanstack/react-router";

const ESS_SERVICES: readonly EssServiceItem[] = [
  {
    id: "patrol",
    icon: PatrolSpotIcon,
    title: "Patroli",
    subtitle: "Scan checkpoint",
    to: "/ess/home/patrol",
  },
  {
    id: "leave",
    icon: LeaveSpotIcon,
    title: "Cuti & Izin",
    subtitle: "Ajukan libur",
    to: "/ess/home/leave",
  },
  {
    id: "overtime",
    icon: OvertimeSpotIcon,
    title: "Lembur",
    subtitle: "Jam tambahan",
    to: "/ess/home/overtime",
  },
  {
    id: "shift-swap",
    icon: ShiftSwapSpotIcon,
    title: "Tukar Shift",
    subtitle: "Ganti jadwal",
    to: "/ess/home/shift-swap",
  },
  {
    id: "reimbursements",
    icon: ReimbursementSpotIcon,
    title: "Reimbursement",
    subtitle: "Klaim biaya",
    to: "/ess/home/reimbursements",
  },
  {
    id: "cash-advance",
    icon: CashAdvanceSpotIcon,
    title: "Kas Bon",
    subtitle: "Cicilan potong gaji",
    to: "/ess/home/cash-advance",
  },
  {
    id: "business-trips",
    icon: BusinessTripSpotIcon,
    title: "Dinas",
    subtitle: "Perjalanan kerja",
    to: "/ess/home/business-trips",
  },
  {
    id: "payslips",
    icon: PayslipSpotIcon,
    title: "Slip Gaji",
    subtitle: "Rincian payroll",
    to: "/ess/home/payslips",
  },
  {
    id: "tax-documents",
    icon: TaxDocumentsSpotIcon,
    title: "BPJS & Pajak",
    subtitle: "Iuran & 1721-A1",
    to: "/ess/home/tax-documents",
  },
  {
    id: "documents",
    icon: DocumentsSpotIcon,
    title: "Dokumen",
    subtitle: "Arsip pribadi",
    to: "/ess/home/documents",
  },
  {
    id: "announcements",
    icon: AnnouncementsSpotIcon,
    title: "Pengumuman",
    subtitle: "Info perusahaan",
    to: "/ess/home/announcements",
  },
];

export function EssHomePage() {
  // Stores
  const radii = useThemeRadii();

  // Hooks
  const { user } = useAuthSession();
  const navigate = useNavigate();

  return (
    <AppContentContainer>
      <PageTitle
        title={user?.name ? `Halo, ${user.name}` : "Portal Karyawan"}
        description={"Akses cepat presensi dan layanan mandiri karyawan."}
      />

      <AttendanceQuickActionCard />

      <AnimatedGrid minChildWidth={104} gap={2} w={"full"}>
        {ESS_SERVICES.map((item) => {
          const Icon = item.icon;
          return (
            <VStack
              key={item.id}
              data-flip-id={item.id}
              as={"button"}
              align={"center"}
              justify={"start"}
              gap={2}
              px={2}
              py={3}
              rounded={radii.container}
              bg={"bg.body"}
              cursor={"pointer"}
              transition={"background-color 120ms ease, transform 120ms ease"}
              _hover={{ bg: "bg.subtle" }}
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
      </AnimatedGrid>
    </AppContentContainer>
  );
}
