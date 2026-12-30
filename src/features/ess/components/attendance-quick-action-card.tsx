// src/features/ess/components/attendance-quick-action-card.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box, Circle } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type {
  AttendanceQuickActionCardProps,
  AttendanceTodayState,
  AttendanceTodayStatus,
} from "@/features/ess/types/attendance-quick-action.type";
import { DUMMY_ATTENDANCE_TODAY } from "@/shared/constants/dummy-data/ess/attendance-today.dummy";
import {
  ArrowRightIcon,
  CalendarBlankIcon,
  CheckCircleIcon,
  MapPinIcon,
  SignInIcon,
  SignOutIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const STATUS_META: Record<
  AttendanceTodayStatus,
  {
    label: string;
    colorPalette: string;
    actionLabel: string;
    hint: string;
  }
> = {
  not_clocked_in: {
    label: "Belum Masuk",
    colorPalette: "neutral",
    actionLabel: "Clock In",
    hint: "Siap mencatat kehadiran hari ini",
  },
  clocked_in: {
    label: "Sedang Bekerja",
    colorPalette: "green",
    actionLabel: "Clock Out",
    hint: "Jangan lupa clock out saat shift berakhir",
  },
  completed: {
    label: "Selesai",
    colorPalette: "blue",
    actionLabel: "Presensi Selesai",
    hint: "Kehadiran hari ini sudah tercatat lengkap",
  },
  day_off: {
    label: "Hari Libur",
    colorPalette: "neutral",
    actionLabel: "Tidak Ada Shift",
    hint: "Nikmati waktu istirahat Anda hari ini",
  },
};

function formatCurrentTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function formatShortTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function getProgressPercent(status: AttendanceTodayStatus): number {
  if (status === "completed") return 100;
  if (status === "clocked_in") return 55;
  return 0;
}

export const AttendanceQuickActionCard = (
  props: AttendanceQuickActionCardProps,
) => {
  // Props
  const { initialState = DUMMY_ATTENDANCE_TODAY } = props;

  // Stores
  const radii = useThemeRadii();

  // Hooks
  const navigate = useNavigate();

  // States
  const [attendance, setAttendance] =
    useState<AttendanceTodayState>(initialState);
  const [now, setNow] = useState<Date>(() => new Date());

  // Effects — live ticking clock for immediate time awareness
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Derived Values
  const meta = STATUS_META[attendance.status];
  const progressPercent = getProgressPercent(attendance.status);
  const canSubmit =
    attendance.status === "not_clocked_in" ||
    attendance.status === "clocked_in";

  // Handlers
  const handleAction = () => {
    const timeLabel = formatShortTime(new Date());

    if (attendance.status === "not_clocked_in") {
      setAttendance((prev) => ({
        ...prev,
        status: "clocked_in",
        clockInTime: timeLabel,
      }));
      toast.success(`Clock In berhasil pukul ${timeLabel} WIB`);
      return;
    }

    if (attendance.status === "clocked_in") {
      setAttendance((prev) => ({
        ...prev,
        status: "completed",
        clockOutTime: timeLabel,
      }));
      toast.success(`Clock Out berhasil pukul ${timeLabel} WIB`);
    }
  };

  return (
    <VStack gap={4} p={5} w={"full"} rounded={radii.container} bg={"bg.body"}>
      {/* Top schedule & status context */}
      <HStack
        justify={"space-between"}
        align={"center"}
        wrap={"wrap"}
        gap={3}
        w={"full"}
      >
        <VStack gap={1} minW={0}>
          <P fontSize={"sm"} fontWeight={"semibold"}>
            {`${attendance.dateLabel} • ${attendance.shiftName} (${attendance.shiftStart} – ${attendance.shiftEnd})`}
          </P>

          <HStack gap={2} align={"center"} wrap={"wrap"}>
            <HStack gap={1} align={"center"}>
              <AppIcon icon={MapPinIcon} size={"xs"} color={"fg.subtle"} />
              <P fontSize={"xs"} color={"fg.muted"}>
                {attendance.locationName}
              </P>
            </HStack>

            <HStack gap={1} align={"center"}>
              <Circle
                boxSize={"6px"}
                bg={attendance.withinGeofence ? "green.solid" : "orange.solid"}
              />
              <P fontSize={"xs"} color={"fg.subtle"}>
                {attendance.withinGeofence ? "Dalam radius" : "Di luar radius"}
              </P>
            </HStack>
          </HStack>
        </VStack>

        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      </HStack>

      <Separator />

      {/* Hero clock, shift progress, and single dynamic CTA */}
      <HStack
        justify={"space-between"}
        align={{ base: "stretch", md: "center" }}
        flexDir={{ base: "column", md: "row" }}
        gap={5}
        w={"full"}
      >
        <VStack gap={3} flex={1} minW={0}>
          <VStack gap={1}>
            <Heading
              size={"3xl"}
              fontSize={"3xl"}
              fontWeight={"bold"}
              letterSpacing={"tight"}
              fontVariantNumeric={"tabular-nums"}
              lineHeight={1.05}
            >
              {`${formatCurrentTime(now)} WIB`}
            </Heading>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {meta.hint}
            </P>
          </VStack>

          {attendance.status !== "day_off" && (
            <HStack gap={3} align={"center"} w={"full"} maxW={"360px"}>
              <VStack align={"start"} flexShrink={0}>
                <P fontSize={"xs"} color={"fg.subtle"}>
                  {"Masuk"}
                </P>
                <P
                  fontSize={"sm"}
                  fontWeight={"semibold"}
                  fontVariantNumeric={"tabular-nums"}
                >
                  {attendance.clockInTime ?? "--:--"}
                </P>
              </VStack>

              <Box
                flex={1}
                h={"6px"}
                rounded={"full"}
                bg={"bg.muted"}
                overflow={"hidden"}
              >
                <Box
                  h={"full"}
                  w={`${progressPercent}%`}
                  rounded={"full"}
                  bg={
                    attendance.status === "completed"
                      ? "blue.solid"
                      : "green.solid"
                  }
                  transition={"width 300ms ease"}
                />
              </Box>

              <VStack align={"end"} flexShrink={0}>
                <P fontSize={"xs"} color={"fg.subtle"}>
                  {"Pulang"}
                </P>
                <P
                  fontSize={"sm"}
                  fontWeight={"semibold"}
                  fontVariantNumeric={"tabular-nums"}
                >
                  {attendance.clockOutTime ?? "--:--"}
                </P>
              </VStack>
            </HStack>
          )}
        </VStack>

        <VStack
          gap={2}
          align={{ base: "stretch", md: "end" }}
          w={{ base: "full", md: "auto" }}
          flexShrink={0}
        >
          <Button
            size={"lg"}
            w={{ base: "full", md: "200px" }}
            primary={attendance.status === "not_clocked_in"}
            colorPalette={
              attendance.status === "clocked_in"
                ? "red"
                : attendance.status === "completed"
                  ? "blue"
                  : undefined
            }
            variant={
              attendance.status === "not_clocked_in" ||
              attendance.status === "clocked_in"
                ? "solid"
                : "subtle"
            }
            disabled={!canSubmit}
            onClick={handleAction}
          >
            {attendance.status === "not_clocked_in" && (
              <AppIcon icon={SignInIcon} />
            )}
            {attendance.status === "clocked_in" && (
              <AppIcon icon={SignOutIcon} />
            )}
            {attendance.status === "completed" && (
              <AppIcon icon={CheckCircleIcon} />
            )}
            {attendance.status === "day_off" && (
              <AppIcon icon={CalendarBlankIcon} />
            )}
            {meta.actionLabel}
          </Button>

          <Button
            variant={"ghost"}
            size={"xs"}
            w={{ base: "full", md: "fit-content" }}
            color={"fg.muted"}
            onClick={() => {
              void navigate({
                to:
                  attendance.status === "day_off"
                    ? "/ess/schedules"
                    : "/ess/attendance",
              });
            }}
          >
            {attendance.status === "day_off"
              ? "Lihat Jadwal"
              : "Riwayat Presensi"}
            <AppIcon icon={ArrowRightIcon} size={"xs"} />
          </Button>
        </VStack>
      </HStack>
    </VStack>
  );
};
