// src/features/ess/components/ess-service-icons-old.tsx

import type { EssServiceIconProps } from "@/features/ess/types/ess-service.type";
import { useId } from "react";

export function AttendanceSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const bodyGrad = `${uid}-body`;
  const checkGrad = `${uid}-check`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={bodyGrad}
          x1={"8"}
          y1={"6"}
          x2={"36"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#3B82F6"} />
          <stop offset={"1"} stopColor={"#1D4ED8"} />
        </linearGradient>
        <linearGradient
          id={checkGrad}
          x1={"28"}
          y1={"28"}
          x2={"44"}
          y2={"44"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#34D399"} />
          <stop offset={"1"} stopColor={"#059669"} />
        </linearGradient>
      </defs>
      {/* Smartphone / scanner frame */}
      <rect
        x={"9"}
        y={"5"}
        width={"26"}
        height={"38"}
        rx={"6"}
        fill={`url(#${bodyGrad})`}
      />
      <rect
        x={"12"}
        y={"9"}
        width={"20"}
        height={"30"}
        rx={"3.5"}
        fill={"#EFF6FF"}
      />
      {/* Fingerprint arcs */}
      <path
        d={"M17 25.5C17 21.3579 19.2386 18 22 18C24.7614 18 27 21.3579 27 25.5"}
        stroke={"#2563EB"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
      />
      <path
        d={
          "M19.5 27.5C19.5 23.9101 20.6193 21 22 21C23.3807 21 24.5 23.9101 24.5 27.5"
        }
        stroke={"#60A5FA"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
      />
      <path
        d={"M15.2 21C16.2 17.5 18.8 15 22 15C25.2 15 27.8 17.5 28.8 21"}
        stroke={"#93C5FD"}
        strokeWidth={"1.8"}
        strokeLinecap={"round"}
      />
      <path
        d={"M22 23.5V30"}
        stroke={"#1D4ED8"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
      />
      {/* Top speaker notch */}
      <rect
        x={"18"}
        y={"6.5"}
        width={"8"}
        height={"1.8"}
        rx={"0.9"}
        fill={"#93C5FD"}
      />
      {/* Floating check badge */}
      <circle
        cx={"35"}
        cy={"35"}
        r={"9"}
        fill={`url(#${checkGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"2.5"}
      />
      <path
        d={"M31.2 35.1L33.9 37.8L39.1 32.4"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.4"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function PatrolSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const shieldGrad = `${uid}-shield`;
  const beamGrad = `${uid}-beam`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={shieldGrad}
          x1={"10"}
          y1={"6"}
          x2={"38"}
          y2={"44"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#0F766E"} />
          <stop offset={"1"} stopColor={"#115E59"} />
        </linearGradient>
        <linearGradient
          id={beamGrad}
          x1={"24"}
          y1={"12"}
          x2={"24"}
          y2={"36"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FDE047"} />
          <stop offset={"1"} stopColor={"#F59E0B"} />
        </linearGradient>
      </defs>
      {/* Shield silhouette */}
      <path
        d={
          "M24 4L8 10.2V22.5C8 33.1 14.9 40.9 24 44C33.1 40.9 40 33.1 40 22.5V10.2L24 4Z"
        }
        fill={`url(#${shieldGrad})`}
      />
      <path
        d={
          "M24 7.5L11.5 12.4V22.4C11.5 31.1 16.9 37.5 24 40.2C31.1 37.5 36.5 31.1 36.5 22.4V12.4L24 7.5Z"
        }
        fill={"#14B8A6"}
        fillOpacity={"0.35"}
        stroke={"#5EEAD4"}
        strokeWidth={"1.2"}
      />
      {/* Route checkpoint line */}
      <path
        d={"M17 31C18.5 26 22.5 26.5 24 22.5C25.5 18.5 29.5 19.5 31 15.5"}
        stroke={"#CCFBF1"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeDasharray={"2.5 3"}
      />
      {/* Checkpoints */}
      <circle
        cx={"17"}
        cy={"31"}
        r={"3"}
        fill={"#2DD4BF"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.6"}
      />
      <circle
        cx={"24"}
        cy={"22.5"}
        r={"3"}
        fill={"#FDE047"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.6"}
      />
      {/* Active top pin */}
      <path
        d={
          "M31 10C28.2386 10 26 12.2386 26 15C26 18.6 31 23 31 23C31 23 36 18.6 36 15C36 12.2386 33.7614 10 31 10Z"
        }
        fill={`url(#${beamGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"1.5"}
      />
      <circle cx={"31"} cy={"15"} r={"2"} fill={"#78350F"} />
    </svg>
  );
}

export function ScheduleSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const headerGrad = `${uid}-hdr`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={headerGrad}
          x1={"6"}
          y1={"10"}
          x2={"42"}
          y2={"20"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#8B5CF6"} />
          <stop offset={"1"} stopColor={"#6D28D9"} />
        </linearGradient>
      </defs>
      {/* Back tilted page */}
      <rect
        x={"10"}
        y={"11"}
        width={"32"}
        height={"31"}
        rx={"6"}
        transform={"rotate(5 26 26)"}
        fill={"#DDD6FE"}
      />
      {/* Main calendar card */}
      <rect
        x={"6"}
        y={"10"}
        width={"34"}
        height={"32"}
        rx={"6"}
        fill={"#FFFFFF"}
        stroke={"#E2E8F0"}
        strokeWidth={"1.5"}
      />
      {/* Purple header */}
      <path
        d={
          "M6 16C6 12.6863 8.68629 10 12 10H34C37.3137 10 40 12.6863 40 16V19.5H6V16Z"
        }
        fill={`url(#${headerGrad})`}
      />
      {/* Binder rings */}
      <rect
        x={"14"}
        y={"5.5"}
        width={"4"}
        height={"8.5"}
        rx={"2"}
        fill={"#475569"}
        stroke={"#FFFFFF"}
        strokeWidth={"1"}
      />
      <rect
        x={"28"}
        y={"5.5"}
        width={"4"}
        height={"8.5"}
        rx={"2"}
        fill={"#475569"}
        stroke={"#FFFFFF"}
        strokeWidth={"1"}
      />
      {/* Colored shift blocks */}
      <rect
        x={"11"}
        y={"24"}
        width={"11"}
        height={"5"}
        rx={"2.5"}
        fill={"#38BDF8"}
      />
      <rect
        x={"24"}
        y={"24"}
        width={"11"}
        height={"5"}
        rx={"2.5"}
        fill={"#E2E8F0"}
      />
      <rect
        x={"11"}
        y={"32"}
        width={"7"}
        height={"5"}
        rx={"2.5"}
        fill={"#E2E8F0"}
      />
      <rect
        x={"20"}
        y={"32"}
        width={"15"}
        height={"5"}
        rx={"2.5"}
        fill={"#FBBF24"}
      />
      {/* Active day star dot */}
      <circle cx={"35"} cy={"14.8"} r={"2"} fill={"#FDE047"} />
    </svg>
  );
}

export function LeaveSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const sunGrad = `${uid}-sun`;
  const canopyGrad = `${uid}-canopy`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={sunGrad}
          x1={"28"}
          y1={"5"}
          x2={"42"}
          y2={"21"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FDE047"} />
          <stop offset={"1"} stopColor={"#F59E0B"} />
        </linearGradient>
        <linearGradient
          id={canopyGrad}
          x1={"6"}
          y1={"15"}
          x2={"36"}
          y2={"30"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#34D399"} />
          <stop offset={"1"} stopColor={"#059669"} />
        </linearGradient>
      </defs>
      {/* Warm sun */}
      <circle cx={"34"} cy={"14"} r={"8"} fill={`url(#${sunGrad})`} />
      {/* Soft sand wave */}
      <path
        d={
          "M7 39C11 35 19 33 27 33C34 33 39 35 42 39C38 41.5 31 43 24 43C17 43 10.5 41.5 7 39Z"
        }
        fill={"#FDE68A"}
      />
      <path
        d={"M9 39.5C13 37.5 20 36.5 27 37C33 37.5 37.5 38.5 40.5 40"}
        stroke={"#38BDF8"}
        strokeWidth={"2.2"}
        strokeLinecap={"round"}
      />
      {/* Beach umbrella pole */}
      <path
        d={"M20 20L27.5 39"}
        stroke={"#78350F"}
        strokeWidth={"3"}
        strokeLinecap={"round"}
      />
      {/* Umbrella canopy */}
      <g transform={"rotate(-10 22 22)"}>
        <path
          d={
            "M7.5 24.5C9.5 16.5 18 11.5 26 14C32.5 16 36.5 21 36.5 27.5L7.5 24.5Z"
          }
          fill={`url(#${canopyGrad})`}
        />
        {/* White stripe on canopy */}
        <path
          d={
            "M17 25.5C17.5 18.5 21 13.8 25.5 14C28.2 14.2 30 19.5 28 26.8L17 25.5Z"
          }
          fill={"#FFFFFF"}
        />
        {/* Coral center tip */}
        <circle cx={"24.5"} cy={"13.5"} r={"2"} fill={"#FB7185"} />
      </g>
    </svg>
  );
}

export function OvertimeSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const moonGrad = `${uid}-moon`;
  const clockGrad = `${uid}-clock`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={moonGrad}
          x1={"6"}
          y1={"5"}
          x2={"34"}
          y2={"36"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#6366F1"} />
          <stop offset={"1"} stopColor={"#312E81"} />
        </linearGradient>
        <linearGradient
          id={clockGrad}
          x1={"22"}
          y1={"20"}
          x2={"42"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FBBF24"} />
          <stop offset={"1"} stopColor={"#EA580C"} />
        </linearGradient>
      </defs>
      {/* Night crescent */}
      <path
        d={
          "M25.5 6C15.835 6 8 13.835 8 23.5C8 33.165 15.835 41 25.5 41C29.8 41 33.7 39.4 36.7 36.8C34.2 37.3 31.6 37.1 29.1 36C21.8 32.9 18.4 24.4 21.5 17.1C23.1 13.4 26 10.7 29.5 9.2C28.2 7.2 26.9 6 25.5 6Z"
        }
        fill={`url(#${moonGrad})`}
      />
      {/* Twinkling stars */}
      <path
        d={
          "M31 8L32.1 11.1L35.2 12.2L32.1 13.3L31 16.4L29.9 13.3L26.8 12.2L29.9 11.1L31 8Z"
        }
        fill={"#FDE047"}
      />
      <circle cx={"39.5"} cy={"15.5"} r={"2"} fill={"#FBBF24"} />
      <circle cx={"15"} cy={"11"} r={"1.5"} fill={"#C7D2FE"} />
      {/* Warm overtime clock */}
      <circle
        cx={"31.5"}
        cy={"31.5"}
        r={"11.5"}
        fill={`url(#${clockGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
      />
      <circle cx={"31.5"} cy={"31.5"} r={"8.5"} fill={"#FFFBEB"} />
      <path
        d={"M31.5 26.5V31.5L35 33.5"}
        stroke={"#EA580C"}
        strokeWidth={"2.2"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function ShiftSwapSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const dayGrad = `${uid}-day`;
  const nightGrad = `${uid}-night`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={dayGrad}
          x1={"4"}
          y1={"8"}
          x2={"26"}
          y2={"30"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#38BDF8"} />
          <stop offset={"1"} stopColor={"#0284C7"} />
        </linearGradient>
        <linearGradient
          id={nightGrad}
          x1={"22"}
          y1={"18"}
          x2={"44"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#8B5CF6"} />
          <stop offset={"1"} stopColor={"#4C1D95"} />
        </linearGradient>
      </defs>
      {/* Day shift tile */}
      <rect
        x={"5"}
        y={"7"}
        width={"21"}
        height={"21"}
        rx={"6"}
        fill={`url(#${dayGrad})`}
      />
      <circle cx={"15.5"} cy={"17.5"} r={"4.5"} fill={"#FDE047"} />
      {/* Night shift tile */}
      <rect
        x={"22"}
        y={"20"}
        width={"21"}
        height={"21"}
        rx={"6"}
        fill={`url(#${nightGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
      />
      <path
        d={
          "M34.2 26.2C32.9 25.7 31.3 25.8 30 26.6C27.8 27.9 27.1 30.8 28.4 33C29.7 35.2 32.6 35.9 34.8 34.6C35.8 34 36.5 33.1 36.8 32C35.4 32.4 33.8 31.9 33 30.5C32.1 29.1 32.7 27.2 34.2 26.2Z"
        }
        fill={"#FDE68A"}
      />
      {/* Top right swap arrow */}
      <path
        d={"M30 11.5C33.5 11.5 36.5 13.5 37.5 16.5"}
        stroke={"#F97316"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
      />
      <path
        d={"M34.2 15.8L37.8 17L39 13.5"}
        stroke={"#F97316"}
        strokeWidth={"2.4"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
      {/* Bottom left swap arrow */}
      <path
        d={"M18 36.5C14.5 36.5 11.5 34.5 10.5 31.5"}
        stroke={"#14B8A6"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
      />
      <path
        d={"M13.8 32.2L10.2 31L9 34.5"}
        stroke={"#14B8A6"}
        strokeWidth={"2.4"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function ReimbursementSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const walletGrad = `${uid}-wallet`;
  const coinGrad = `${uid}-coin`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={walletGrad}
          x1={"5"}
          y1={"15"}
          x2={"39"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#EC4899"} />
          <stop offset={"1"} stopColor={"#BE185D"} />
        </linearGradient>
        <linearGradient
          id={coinGrad}
          x1={"28"}
          y1={"5"}
          x2={"44"}
          y2={"21"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FDE047"} />
          <stop offset={"1"} stopColor={"#D97706"} />
        </linearGradient>
      </defs>
      {/* Peeking banknote */}
      <rect
        x={"10"}
        y={"9"}
        width={"24"}
        height={"15"}
        rx={"3"}
        transform={"rotate(-8 22 16)"}
        fill={"#10B981"}
      />
      <rect
        x={"13"}
        y={"11.5"}
        width={"18"}
        height={"10"}
        rx={"1.5"}
        transform={"rotate(-8 22 16)"}
        stroke={"#A7F3D0"}
        strokeWidth={"1.3"}
      />
      {/* Wallet body */}
      <rect
        x={"5"}
        y={"17"}
        width={"34"}
        height={"24"}
        rx={"6"}
        fill={`url(#${walletGrad})`}
      />
      {/* Clasp flap */}
      <path
        d={
          "M28 24H40.5C41.8807 24 43 25.1193 43 26.5V31.5C43 32.8807 41.8807 34 40.5 34H28C25.2386 34 23 31.7614 23 29C23 26.2386 25.2386 24 28 24Z"
        }
        fill={"#F472B6"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.5"}
      />
      <circle cx={"28.5"} cy={"29"} r={"2.5"} fill={"#FFF1F2"} />
      {/* Stitched corner */}
      <path
        d={"M9 22H18"}
        stroke={"#FBCFE8"}
        strokeWidth={"1.5"}
        strokeLinecap={"round"}
        strokeDasharray={"2 2.5"}
      />
      {/* Floating coin */}
      <circle
        cx={"35.5"}
        cy={"13"}
        r={"7.5"}
        fill={`url(#${coinGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"1.8"}
      />
      <circle
        cx={"35.5"}
        cy={"13"}
        r={"4.5"}
        stroke={"#FEF08A"}
        strokeWidth={"1.4"}
      />
      <path
        d={"M35.5 10.2V15.8"}
        stroke={"#92400E"}
        strokeWidth={"1.8"}
        strokeLinecap={"round"}
      />
    </svg>
  );
}

export function BusinessTripSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const bagGrad = `${uid}-bag`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={bagGrad}
          x1={"6"}
          y1={"17"}
          x2={"36"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#6366F1"} />
          <stop offset={"1"} stopColor={"#3730A3"} />
        </linearGradient>
      </defs>
      {/* Handle */}
      <path
        d={
          "M16 17V13.5C16 11.567 17.567 10 19.5 10H24.5C26.433 10 28 11.567 28 13.5V17"
        }
        stroke={"#4338CA"}
        strokeWidth={"3.2"}
        strokeLinecap={"round"}
      />
      {/* Suitcase body */}
      <rect
        x={"6"}
        y={"16"}
        width={"32"}
        height={"25"}
        rx={"5.5"}
        fill={`url(#${bagGrad})`}
      />
      {/* Vertical straps */}
      <rect x={"13"} y={"16"} width={"3.5"} height={"25"} fill={"#312E81"} />
      <rect x={"27.5"} y={"16"} width={"3.5"} height={"25"} fill={"#312E81"} />
      {/* Travel sticker */}
      <rect
        x={"18"}
        y={"28"}
        width={"8"}
        height={"7"}
        rx={"1.5"}
        transform={"rotate(-10 22 31)"}
        fill={"#FBBF24"}
      />
      <circle cx={"22"} cy={"31.5"} r={"1.5"} fill={"#FFFFFF"} />
      {/* Vapor trail */}
      <path
        d={"M25 18C28.5 15 31.5 12.5 34.5 11.5"}
        stroke={"#38BDF8"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeDasharray={"2.5 2.5"}
      />
      {/* Miniature airplane */}
      <path
        d={
          "M44.2 6.8C44.9 6.1 45.9 7.1 45.2 7.8L41.5 11.5L43 18.8L40.8 20.8L38 14.3L34.7 17.3L35.4 20L33.7 21.5L32.1 17.6L28.2 16L29.7 14.3L32.4 15L35.4 11.7L28.9 8.9L30.9 6.7L38.2 8.2L44.2 6.8Z"
        }
        fill={"#F43F5E"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.3"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function PayslipSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const topGrad = `${uid}-top`;
  const badgeGrad = `${uid}-badge`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={topGrad}
          x1={"9"}
          y1={"5"}
          x2={"36"}
          y2={"15"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#10B981"} />
          <stop offset={"1"} stopColor={"#047857"} />
        </linearGradient>
        <linearGradient
          id={badgeGrad}
          x1={"26"}
          y1={"25"}
          x2={"44"}
          y2={"43"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FDE047"} />
          <stop offset={"1"} stopColor={"#EA580C"} />
        </linearGradient>
      </defs>
      {/* Receipt body with serrated bottom */}
      <path
        d={
          "M9 10C9 7.23858 11.2386 5 14 5H30C32.7614 5 35 7.23858 35 10V42L31 39.2L26.5 42L22 39.2L17.5 42L13 39.2L9 42V10Z"
        }
        fill={"#FFFFFF"}
        stroke={"#CBD5E1"}
        strokeWidth={"1.5"}
        strokeLinejoin={"round"}
      />
      {/* Green header banner */}
      <path
        d={
          "M9 10C9 7.23858 11.2386 5 14 5H30C32.7614 5 35 7.23858 35 10V14.5H9V10Z"
        }
        fill={`url(#${topGrad})`}
      />
      {/* Lines */}
      <rect
        x={"13.5"}
        y={"19.5"}
        width={"17"}
        height={"3"}
        rx={"1.5"}
        fill={"#A7F3D0"}
      />
      <rect
        x={"13.5"}
        y={"25.5"}
        width={"12"}
        height={"2.6"}
        rx={"1.3"}
        fill={"#CBD5E1"}
      />
      <rect
        x={"13.5"}
        y={"31"}
        width={"9"}
        height={"2.6"}
        rx={"1.3"}
        fill={"#CBD5E1"}
      />
      {/* Gold coin emblem */}
      <circle
        cx={"34.5"}
        cy={"33.5"}
        r={"9"}
        fill={`url(#${badgeGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"2.2"}
      />
      <text
        x={"34.5"}
        y={"36.8"}
        textAnchor={"middle"}
        fill={"#FFFFFF"}
        fontSize={"9"}
        fontWeight={"800"}
        fontFamily={"system-ui, sans-serif"}
      >
        {"Rp"}
      </text>
    </svg>
  );
}

export function TaxDocumentsSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const docGrad = `${uid}-doc`;
  const sealGrad = `${uid}-seal`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={docGrad}
          x1={"9"}
          y1={"5"}
          x2={"36"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#0284C7"} />
          <stop offset={"1"} stopColor={"#1E3A8A"} />
        </linearGradient>
        <linearGradient
          id={sealGrad}
          x1={"26"}
          y1={"22"}
          x2={"42"}
          y2={"38"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FBBF24"} />
          <stop offset={"1"} stopColor={"#D97706"} />
        </linearGradient>
      </defs>
      {/* Back teal sheet */}
      <rect
        x={"13"}
        y={"5"}
        width={"24"}
        height={"31"}
        rx={"4"}
        fill={"#93C5FD"}
      />
      {/* Front official card */}
      <rect
        x={"7"}
        y={"9"}
        width={"28"}
        height={"33"}
        rx={"5"}
        fill={`url(#${docGrad})`}
      />
      {/* Header lines */}
      <rect
        x={"12"}
        y={"15"}
        width={"16"}
        height={"3"}
        rx={"1.5"}
        fill={"#E0F2FE"}
      />
      <rect
        x={"12"}
        y={"21"}
        width={"12"}
        height={"2.4"}
        rx={"1.2"}
        fill={"#60A5FA"}
      />
      <rect
        x={"12"}
        y={"26.5"}
        width={"14"}
        height={"2.4"}
        rx={"1.2"}
        fill={"#60A5FA"}
      />
      <rect
        x={"12"}
        y={"32"}
        width={"9"}
        height={"2.4"}
        rx={"1.2"}
        fill={"#38BDF8"}
      />
      {/* Ribbons */}
      <path d={"M31 33L28 43L33.5 40.5L39 43L36 33H31Z"} fill={"#F59E0B"} />
      {/* Gold official seal */}
      <circle
        cx={"33.5"}
        cy={"29.5"}
        r={"8.5"}
        fill={`url(#${sealGrad})`}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
      />
      <path
        d={
          "M33.5 24.8L34.9 27.6L38 28L35.7 30.2L36.2 33.3L33.5 31.8L30.8 33.3L31.3 30.2L29 28L32.1 27.6L33.5 24.8Z"
        }
        fill={"#FFFFFF"}
      />
    </svg>
  );
}

export function DocumentsSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const frontGrad = `${uid}-front`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={frontGrad}
          x1={"4"}
          y1={"18"}
          x2={"44"}
          y2={"42"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FBBF24"} />
          <stop offset={"1"} stopColor={"#F59E0B"} />
        </linearGradient>
      </defs>
      {/* Folder back tab */}
      <path
        d={
          "M6 14C6 11.2386 8.23858 9 11 9H18.5C19.8 9 21 9.6 21.8 10.6L23.7 13H37C39.7614 13 42 15.2386 42 18V36C42 38.7614 39.7614 41 37 41H11C8.23858 41 6 38.7614 6 36V14Z"
        }
        fill={"#D97706"}
      />
      {/* Fanning colored sheets */}
      <rect
        x={"11"}
        y={"12"}
        width={"21"}
        height={"16"}
        rx={"2.5"}
        transform={"rotate(-8 21 20)"}
        fill={"#38BDF8"}
      />
      <rect
        x={"17"}
        y={"11"}
        width={"21"}
        height={"16"}
        rx={"2.5"}
        transform={"rotate(7 27 19)"}
        fill={"#FB7185"}
      />
      <rect
        x={"13"}
        y={"14"}
        width={"23"}
        height={"16"}
        rx={"2.5"}
        fill={"#FFFFFF"}
        stroke={"#E2E8F0"}
        strokeWidth={"1.2"}
      />
      {/* Folder front flap */}
      <path
        d={
          "M4.5 22.5C4.5 19.7386 6.73858 17.5 9.5 17.5H38.5C41.2614 17.5 43.5 19.7386 43.5 22.5L41.8 36.5C41.5 39 39.3 41 36.8 41H11.2C8.7 41 6.5 39 6.2 36.5L4.5 22.5Z"
        }
        fill={`url(#${frontGrad})`}
      />
      {/* Highlight lip */}
      <path
        d={"M10 21.5H38"}
        stroke={"#FEF3C7"}
        strokeWidth={"1.6"}
        strokeLinecap={"round"}
      />
      <circle
        cx={"24"}
        cy={"30.5"}
        r={"3.2"}
        fill={"#B45309"}
        fillOpacity={"0.35"}
      />
    </svg>
  );
}

export function AnnouncementsSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const hornGrad = `${uid}-horn`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={hornGrad}
          x1={"9"}
          y1={"10"}
          x2={"33"}
          y2={"32"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FB7185"} />
          <stop offset={"1"} stopColor={"#E11D48"} />
        </linearGradient>
      </defs>
      {/* Handle */}
      <path
        d={
          "M15 27L18.5 39.5C19 41.2 17.8 42.8 16 42.8H14C12.7 42.8 11.6 41.9 11.3 40.6L8.2 28.5L15 27Z"
        }
        fill={"#334155"}
      />
      {/* Cone body */}
      <path
        d={
          "M12 20L32.5 8.5C33.8 7.8 35.5 8.7 35.5 10.2V31.8C35.5 33.3 33.8 34.2 32.5 33.5L12 22V20Z"
        }
        fill={`url(#${hornGrad})`}
      />
      {/* Mouth oval */}
      <ellipse cx={"34.5"} cy={"21"} rx={"3"} ry={"12.5"} fill={"#9F1239"} />
      {/* Rear cap */}
      <rect
        x={"5"}
        y={"16.5"}
        width={"9"}
        height={"11"}
        rx={"5"}
        fill={"#1E293B"}
      />
      {/* Stripe */}
      <path
        d={"M18 17V25"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.5"}
        strokeLinecap={"round"}
      />
      {/* Dynamic sound waves */}
      <path
        d={"M40 15.5C41.8 17.1 42.8 19 42.8 21C42.8 23 41.8 24.9 40 26.5"}
        stroke={"#F59E0B"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
      />
      <path
        d={
          "M42.8 11.5C45.3 14.1 46.5 17.4 46.5 21C46.5 24.6 45.3 27.9 42.8 30.5"
        }
        stroke={"#FBBF24"}
        strokeWidth={"2.2"}
        strokeLinecap={"round"}
      />
    </svg>
  );
}

export function ProfileSpotIconOld(props: EssServiceIconProps) {
  const { size = 48 } = props;
  const uid = useId();
  const cardGrad = `${uid}-card`;
  const strapGrad = `${uid}-strap`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <defs>
        <linearGradient
          id={cardGrad}
          x1={"9"}
          y1={"12"}
          x2={"39"}
          y2={"44"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#FFFFFF"} />
          <stop offset={"1"} stopColor={"#F1F5F9"} />
        </linearGradient>
        <linearGradient
          id={strapGrad}
          x1={"19"}
          y1={"4"}
          x2={"29"}
          y2={"15"}
          gradientUnits={"userSpaceOnUse"}
        >
          <stop stopColor={"#38BDF8"} />
          <stop offset={"1"} stopColor={"#0284C7"} />
        </linearGradient>
      </defs>
      {/* Lanyard strap */}
      <path d={"M19 4H29L27.5 13H20.5L19 4Z"} fill={`url(#${strapGrad})`} />
      {/* Badge body */}
      <rect
        x={"9"}
        y={"12"}
        width={"30"}
        height={"31"}
        rx={"6"}
        fill={`url(#${cardGrad})`}
        stroke={"#CBD5E1"}
        strokeWidth={"1.5"}
      />
      {/* Top color band */}
      <path
        d={
          "M9 18C9 14.6863 11.6863 12 15 12H33C36.3137 12 39 14.6863 39 18V19.5H9V18Z"
        }
        fill={"#0EA5E9"}
      />
      {/* Slot cutout */}
      <rect
        x={"20"}
        y={"14.3"}
        width={"8"}
        height={"2.6"}
        rx={"1.3"}
        fill={"#E0F2FE"}
      />
      {/* Avatar circle */}
      <circle cx={"24"} cy={"27"} r={"5"} fill={"#FB7185"} />
      <path
        d={"M15.5 39C16.8 34.8 20.1 33 24 33C27.9 33 31.2 34.8 32.5 39"}
        fill={"#6366F1"}
      />
      {/* Verified dot */}
      <circle
        cx={"37"}
        cy={"39.5"}
        r={"6"}
        fill={"#10B981"}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
      />
      <path
        d={"M34.5 39.6L36.3 41.4L39.6 38"}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}
