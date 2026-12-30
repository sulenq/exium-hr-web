// src/routes/hr/employees/$employeeId.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  ArrowLeftIcon,
  CalendarCheckIcon,
  ClockUserIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  FingerprintIcon,
  LaptopIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

const EMPLOYEE_SUBMENUS = [
  {
    key: "profile",
    icon: UserIcon,
    title: "Profil & Biodata",
    description: "Data diri, kontak darurat, pendidikan, dan rekening bank.",
  },
  {
    key: "documents",
    icon: FilesIcon,
    title: "Kontrak & Dokumen",
    description: "PKWT/PKWTT, SK mutasi, KTP, NPWP, dan sertifikat.",
  },
  {
    key: "attendance",
    icon: FingerprintIcon,
    title: "Presensi & Jadwal",
    description: "Riwayat hadir, jadwal shift, dan penempatan client site.",
  },
  {
    key: "leave",
    icon: CalendarCheckIcon,
    title: "Cuti & Lembur",
    description: "Kuota cuti, riwayat pengajuan, dan rekap jam lembur.",
  },
  {
    key: "payroll",
    icon: CurrencyCircleDollarIcon,
    title: "Gaji, Slip & Pajak",
    description: "Komponen gaji, riwayat slip, BPJS, dan 1721-A1.",
  },
  {
    key: "assets",
    icon: LaptopIcon,
    title: "Aset Dipegang",
    description: "Perangkat, seragam, HT, atau kartu akses yang dipinjam.",
  },
  {
    key: "activity",
    icon: ClockUserIcon,
    title: "Log Aktivitas Karyawan",
    description: "Riwayat perubahan data, mutasi, login, dan audit tindakan.",
  },
] as const;

export const Route = createFileRoute("/hr/employees/$employeeId")({
  component: RouteComponent,
});

function RouteComponent() {
  // Hooks
  const { employeeId } = Route.useParams();
  const navigate = useNavigate();

  // Stores
  const radii = useThemeRadii();
  const colorPalette = useThemeStore((s) => s.theme.colorPalette);

  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Detail Karyawan"}
          description={
            "Ringkasan singkat karyawan — pilih sub-menu untuk melihat data lengkap."
          }
          actions={
            <Button
              variant={"outline"}
              onClick={() => {
                void navigate({ to: "/hr/employees" });
              }}
            >
              <AppIcon icon={ArrowLeftIcon} />

              {"Kembali"}
            </Button>
          }
        />

        {/* Brief employee summary — full data lives inside each sub-menu */}
        <HStack
          gap={4}
          p={5}
          align={"center"}
          flexWrap={"wrap"}
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
        >
          <Avatar
            name={"Alya Putri Rahma"}
            size={"lg"}
            colorPalette={colorPalette}
            flexShrink={0}
          />

          <VStack gap={1} flex={1} minW={"200px"}>
            <HStack gap={2} align={"center"} flexWrap={"wrap"}>
              <P fontSize={"lg"} fontWeight={"semibold"}>
                {"Alya Putri Rahma"}
              </P>

              <Badge variant={"subtle"} colorPalette={"green"}>
                {"Aktif"}
              </Badge>
            </HStack>

            <P fontSize={"sm"} color={"fg.muted"}>
              {`ID: ${employeeId} • People Operations • Kantor Pusat`}
            </P>
          </VStack>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={4} w={"full"}>
          {EMPLOYEE_SUBMENUS.map((menu) => (
            <VStack
              key={menu.key}
              as={"button"}
              textAlign={"left"}
              gap={2}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
              cursor={"pointer"}
              transition={"background-color 120ms ease"}
              _hover={{ bg: "bg.subtle" }}
              onClick={() => {
                toast.info(`Membuka ${menu.title} (${employeeId}) — demo`);
              }}
            >
              <AppIcon icon={menu.icon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{menu.title}</P>

              <P fontSize={"sm"} color={"fg.subtle"}>
                {menu.description}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
      </AppContentContainer>
    </HrAppShell>
  );
}
