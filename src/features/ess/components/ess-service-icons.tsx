// src/features/ess/components/ess-service-icons.tsx

import type { EssServiceIconProps } from "@/features/ess/types/ess-service.type";

export function AttendanceSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"9"}
        y={"6"}
        width={"26"}
        height={"36"}
        rx={"8"}
        fill={"#2563EB"}
      />
      <path
        d={"M16 25C16 20.5817 18.6863 17 22 17C25.3137 17 28 20.5817 28 25"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.8"}
        strokeLinecap={"round"}
      />
      <path
        d={
          "M19.5 26.5C19.5 23.4624 20.6193 21 22 21C23.3807 21 24.5 23.4624 24.5 26.5V30"
        }
        stroke={"#FFFFFF"}
        strokeWidth={"2.8"}
        strokeLinecap={"round"}
      />
      <circle
        cx={"34.5"}
        cy={"34.5"}
        r={"8.5"}
        fill={"#10B981"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.5"}
      />
      <path
        d={"M31 34.6L33.5 37.1L38.2 32.2"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function PatrolSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M24 5L9 10.8V22.8C9 32.8 15.4 40.1 24 43C32.6 40.1 39 32.8 39 22.8V10.8L24 5Z"
        }
        fill={"#0D9488"}
      />
      <path
        d={
          "M24 14C19.8579 14 16.5 17.3579 16.5 21.5C16.5 26.8 24 33.5 24 33.5C24 33.5 31.5 26.8 31.5 21.5C31.5 17.3579 28.1421 14 24 14Z"
        }
        fill={"#FACC15"}
      />
      <circle cx={"24"} cy={"21.5"} r={"3.2"} fill={"#FFFFFF"} />
    </svg>
  );
}

export function ScheduleSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"7"}
        y={"10"}
        width={"34"}
        height={"31"}
        rx={"8"}
        fill={"#FFFFFF"}
        stroke={"#CBD5E1"}
        strokeWidth={"1.8"}
      />
      <path
        d={
          "M7 18C7 13.5817 10.5817 10 15 10H33C37.4183 10 41 13.5817 41 18V20H7V18Z"
        }
        fill={"#7C3AED"}
      />
      <rect
        x={"14.5"}
        y={"6"}
        width={"4"}
        height={"8"}
        rx={"2"}
        fill={"#7C3AED"}
      />
      <rect
        x={"29.5"}
        y={"6"}
        width={"4"}
        height={"8"}
        rx={"2"}
        fill={"#7C3AED"}
      />
      <rect
        x={"12.5"}
        y={"24.5"}
        width={"12"}
        height={"5.5"}
        rx={"2.75"}
        fill={"#FBBF24"}
      />
      <rect
        x={"27"}
        y={"24.5"}
        width={"8.5"}
        height={"5.5"}
        rx={"2.75"}
        fill={"#DDD6FE"}
      />
      <rect
        x={"12.5"}
        y={"32.5"}
        width={"23"}
        height={"4.5"}
        rx={"2.25"}
        fill={"#DDD6FE"}
      />
    </svg>
  );
}

export function LeaveSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <circle cx={"34.5"} cy={"13.5"} r={"7"} fill={"#FACC15"} />
      <path
        d={
          "M22 25V37.5C22 39.433 20.433 41 18.5 41C16.567 41 15 39.433 15 37.5"
        }
        stroke={"#047857"}
        strokeWidth={"3.2"}
        strokeLinecap={"round"}
      />
      <path
        d={"M6.5 26C7.5 17.2 14.3 11 22 11C29.7 11 36.5 17.2 37.5 26H6.5Z"}
        fill={"#10B981"}
      />
      <path
        d={"M17 26C17.4 17.8 19.6 11 22 11C24.4 11 26.6 17.8 27 26H17Z"}
        fill={"#FFFFFF"}
      />
    </svg>
  );
}

export function OvertimeSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M24 6C14.0589 6 6 14.0589 6 24C6 33.9411 14.0589 42 24 42C29.6 42 34.6 39.4 37.9 35.4C35.2 36.1 32.3 36 29.6 34.8C22 31.6 18.4 22.8 21.6 15.2C23.1 11.7 25.8 9 29.1 7.4C27.5 6.5 25.8 6 24 6Z"
        }
        fill={"#4338CA"}
      />
      <circle
        cx={"31.5"}
        cy={"30.5"}
        r={"10"}
        fill={"#F59E0B"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.5"}
      />
      <path
        d={"M31.5 25V30.5L35.5 32.8"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function ShiftSwapSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"6"}
        y={"6"}
        width={"23"}
        height={"23"}
        rx={"7"}
        fill={"#0EA5E9"}
      />
      <circle cx={"17.5"} cy={"17.5"} r={"5"} fill={"#FFFFFF"} />
      <rect
        x={"19"}
        y={"19"}
        width={"23"}
        height={"23"}
        rx={"7"}
        fill={"#7C3AED"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.5"}
      />
      <path
        d={
          "M32.2 25.5C30.8 24.9 29.1 25.1 27.8 26C25.5 27.5 24.9 30.6 26.4 32.9C27.9 35.2 31 35.8 33.3 34.3C34.3 33.6 35.1 32.6 35.4 31.4C33.9 31.8 32.2 31.3 31.3 29.9C30.4 28.4 30.8 26.5 32.2 25.5Z"
        }
        fill={"#FFFFFF"}
      />
    </svg>
  );
}

export function ReimbursementSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <circle
        cx={"25"}
        cy={"13.5"}
        r={"7.5"}
        fill={"#FACC15"}
        stroke={"#FFFFFF"}
        strokeWidth={"2"}
      />
      <rect
        x={"6"}
        y={"16"}
        width={"34"}
        height={"25"}
        rx={"8"}
        fill={"#E11D48"}
      />
      <path
        d={
          "M29 24H41.5C42.8807 24 44 25.1193 44 26.5V30.5C44 31.8807 42.8807 33 41.5 33H29C26.5147 33 24.5 30.9853 24.5 28.5C24.5 26.0147 26.5147 24 29 24Z"
        }
        fill={"#FB7185"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.8"}
      />
      <circle cx={"29.5"} cy={"28.5"} r={"2.4"} fill={"#FFFFFF"} />
    </svg>
  );
}

export function BusinessTripSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M15.5 16V12.5C15.5 10.567 17.067 9 19 9H23C24.933 9 26.5 10.567 26.5 12.5V16"
        }
        stroke={"#3730A3"}
        strokeWidth={"3.2"}
        strokeLinecap={"round"}
      />
      <rect
        x={"6"}
        y={"16"}
        width={"30"}
        height={"24"}
        rx={"7"}
        fill={"#3730A3"}
      />
      <rect
        x={"13.5"}
        y={"16"}
        width={"3.5"}
        height={"24"}
        fill={"#FFFFFF"}
        fillOpacity={"0.25"}
      />
      <rect
        x={"25"}
        y={"16"}
        width={"3.5"}
        height={"24"}
        fill={"#FFFFFF"}
        fillOpacity={"0.25"}
      />
      <path
        d={
          "M0 -10.5C1.1 -10.5 1.8 -9.3 1.8 -7.8V-2.4L9.2 2.4V4.4L1.8 2V6.6L4.2 8.4V10L0 8.8L-4.2 10V8.4L-1.8 6.6V2L-9.2 4.4V2.4L-1.8 -2.4V-7.8C-1.8 -9.3 -1.1 -10.5 0 -10.5Z"
        }
        transform={"translate(35 15) rotate(45)"}
        fill={"#F43F5E"}
        stroke={"#FFFFFF"}
        strokeWidth={"1.6"}
        strokeLinejoin={"round"}
      />
    </svg>
  );
}

export function PayslipSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M9 11C9 8.23858 11.2386 6 14 6H30C32.7614 6 35 8.23858 35 11V41L30.5 38.2L26.2 41L22 38.2L17.8 41L13.5 38.2L9 41V11Z"
        }
        fill={"#FFFFFF"}
        strokeLinejoin={"round"}
      />
      <path
        d={
          "M9 11C9 8.23858 11.2386 6 14 6H30C32.7614 6 35 8.23858 35 11V16H9V11Z"
        }
        fill={"#059669"}
      />
      <rect
        x={"14"}
        y={"21.5"}
        width={"16"}
        height={"3.2"}
        rx={"1.6"}
        fill={"#A7F3D0"}
      />
      <rect
        x={"14"}
        y={"28"}
        width={"10"}
        height={"3"}
        rx={"1.5"}
        fill={"#CBD5E1"}
      />
      <circle
        cx={"34"}
        cy={"33"}
        r={"9.2"}
        fill={"#F59E0B"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.4"}
      />
      <text
        x={"34"}
        y={"33"}
        dominantBaseline={"central"}
        textAnchor={"middle"}
        fill={"#FFFFFF"}
        fontFamily={"system-ui, sans-serif"}
        style={{ fontSize: "8px", fontWeight: 800, lineHeight: 1 }}
      >
        {"Rp"}
      </text>
    </svg>
  );
}

export function TaxDocumentsSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"8"}
        y={"6"}
        width={"28"}
        height={"36"}
        rx={"7"}
        fill={"#0284C7"}
      />
      <rect
        x={"14"}
        y={"14.5"}
        width={"16"}
        height={"3.2"}
        rx={"1.6"}
        fill={"#FFFFFF"}
      />
      <rect
        x={"14"}
        y={"21"}
        width={"11"}
        height={"3"}
        rx={"1.5"}
        fill={"#FFFFFF"}
        fillOpacity={"0.7"}
      />
      <path d={"M31.5 34L29 43L34 40.5L39 43L36.5 34H31.5Z"} fill={"#F59E0B"} />
      <circle
        cx={"34"}
        cy={"31"}
        r={"8"}
        fill={"#F59E0B"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.4"}
      />
      <path
        d={
          "M34 26.8L35.4 29.6L38.2 31L35.4 32.4L34 35.2L32.6 32.4L29.8 31L32.6 29.6L34 26.8Z"
        }
        fill={"#FFFFFF"}
      />
    </svg>
  );
}

export function DocumentsSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M6 14.5C6 11.4624 8.46243 9 11.5 9H18.5C19.9 9 21.2 9.7 22 10.8L23.5 13H36.5C39.5376 13 42 15.4624 42 18.5V35.5C42 38.5376 39.5376 41 36.5 41H11.5C8.46243 41 6 38.5376 6 35.5V14.5Z"
        }
        fill={"#D97706"}
      />
      <rect
        x={"12"}
        y={"13.5"}
        width={"24"}
        height={"16"}
        rx={"3"}
        fill={"#FFFFFF"}
      />
      <rect
        x={"16"}
        y={"11"}
        width={"16"}
        height={"6"}
        rx={"2"}
        fill={"#3B82F6"}
      />
      <path
        d={
          "M5 23.5C5 20.4624 7.46243 18 10.5 18H37.5C40.5376 18 43 20.4624 43 23.5L41.5 36C41.2 38.8 38.8 41 36 41H12C9.2 41 6.8 38.8 6.5 36L5 23.5Z"
        }
        fill={"#F59E0B"}
      />
    </svg>
  );
}

export function AnnouncementsSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <path
        d={
          "M15.5 27.5L18.5 38.5C19 40.3 17.6 42 15.8 42H14C12.7 42 11.6 41.1 11.3 39.8L8.5 28.5L15.5 27.5Z"
        }
        fill={"#9F1239"}
      />
      <path
        d={
          "M10 19L31.5 9C33 8.3 34.8 9.4 34.8 11V31C34.8 32.6 33 33.7 31.5 33L10 23V19Z"
        }
        fill={"#E11D48"}
      />
      <rect
        x={"5"}
        y={"16.5"}
        width={"9"}
        height={"10"}
        rx={"5"}
        fill={"#9F1239"}
      />
      <path
        d={"M40 16C41.6 17.4 42.5 19.1 42.5 21C42.5 22.9 41.6 24.6 40 26"}
        stroke={"#F59E0B"}
        strokeWidth={"3"}
        strokeLinecap={"round"}
      />
      <path
        d={"M43.2 12C45.3 14.4 46.5 17.5 46.5 21C46.5 24.5 45.3 27.6 43.2 30"}
        stroke={"#F59E0B"}
        strokeWidth={"2.6"}
        strokeLinecap={"round"}
      />
    </svg>
  );
}

export function ProfileSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"9"}
        y={"9"}
        width={"30"}
        height={"33"}
        rx={"8"}
        fill={"#FFFFFF"}
        stroke={"#CBD5E1"}
        strokeWidth={"1.8"}
      />
      <rect
        x={"19"}
        y={"13.5"}
        width={"10"}
        height={"3.2"}
        rx={"1.6"}
        fill={"#CBD5E1"}
      />
      <circle cx={"24"} cy={"25.5"} r={"5.2"} fill={"#2563EB"} />
      <path
        d={"M15 37.5C16.5 33.4 20 31.5 24 31.5C28 31.5 31.5 33.4 33 37.5"}
        fill={"#2563EB"}
      />
      <circle
        cx={"36.5"}
        cy={"37.5"}
        r={"6.5"}
        fill={"#10B981"}
        stroke={"#FFFFFF"}
        strokeWidth={"2.4"}
      />
    </svg>
  );
}

export function CashAdvanceSpotIcon(props: EssServiceIconProps) {
  const { size = 48 } = props;

  return (
    <svg
      width={size}
      height={size}
      viewBox={"0 0 48 48"}
      fill={"none"}
      aria-hidden={true}
    >
      <rect
        x={"5"}
        y={"12"}
        width={"34"}
        height={"22"}
        rx={"6"}
        fill={"#10B981"}
      />
      <circle cx={"22"} cy={"23"} r={"5.5"} fill={"#FFFFFF"} />
      <circle cx={"35"} cy={"31"} r={"9.2"} fill={"#F59E0B"} />
      <text
        x={"35"}
        y={"31"}
        dominantBaseline={"central"}
        textAnchor={"middle"}
        fill={"#FFFFFF"}
        fontFamily={"system-ui, sans-serif"}
        style={{ fontSize: "8px", fontWeight: 800, lineHeight: 1 }}
      >
        {"Rp"}
      </text>
    </svg>
  );
}
