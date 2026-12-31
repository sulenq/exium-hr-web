// src/features/hr/components/employee-onboarding.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Steps } from "@/design-system/components/disclosure/steps/steps";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { Container } from "@/design-system/components/layout/container/container";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { VScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useIsSmallViewport } from "@/design-system/hooks/use-is-small-viewport";
import type {
  EmployeeOnboardingFormValues,
  EmployeeOnboardingModalProps,
} from "@/features/hr/types/employee-submenus.type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

const ONBOARDING_STEPS = [
  {
    title: "Identitas & Kerja",
    shortDesc: "Wajib • Hari pertama",
    badge: "Wajib",
    helper:
      "Isi data minimum hari pertama agar karyawan langsung terdaftar di direktori, absensi, dan kontrak.",
  },
  {
    title: "Payroll & BPJS",
    shortDesc: "Opsional • Pajak & bank",
    badge: "Opsional",
    helper:
      "Seluruh data payroll, pajak (PPh 21 TER), dan BPJS dapat dilengkapi sebelum tutup buku payroll.",
  },
  {
    title: "Domisili & Darurat",
    shortDesc: "Opsional • Alamat & kontak",
    badge: "Opsional",
    helper:
      "Lengkapi alamat domisili serta kontak darurat yang dapat dihubungi dalam keadaan mendesak.",
  },
  {
    title: "Pendidikan",
    shortDesc: "Opsional • Latar belakang",
    badge: "Opsional",
    helper:
      "Riwayat pendidikan terakhir serta catatan tambahan penempatan atau sertifikasi.",
  },
] as const;

const STEP_1_FIELDS: (keyof EmployeeOnboardingFormValues)[] = [
  "nip",
  "name",
  "nik",
  "email",
  "phone",
  "employmentStatus",
  "role",
  "department",
  "branch",
  "joinDate",
  "contractEndDate",
];

const EMPLOYMENT_OPTIONS = [
  { value: "active", label: "PKWTT (Tetap)" },
  { value: "probation", label: "PKWT / Masa Percobaan" },
  { value: "on_leave", label: "Cuti Panjang" },
];

const PTKP_OPTIONS = [
  { value: "TK/0", label: "TK/0 — Tidak Kawin" },
  { value: "TK/1", label: "TK/1" },
  { value: "K/0", label: "K/0 — Kawin" },
  { value: "K/1", label: "K/1" },
  { value: "K/2", label: "K/2" },
  { value: "K/3", label: "K/3" },
];

const PAYROLL_SCHEDULE_OPTIONS = [
  { value: "monthly", label: "Bulanan (Tgl 25)" },
  { value: "biweekly", label: "Dua Mingguan" },
  { value: "weekly", label: "Mingguan" },
];

const EDUCATION_OPTIONS = [
  { value: "SMA/SMK", label: "SMA / SMK" },
  { value: "D3", label: "Diploma (D3)" },
  { value: "S1", label: "Sarjana (S1 / D4)" },
  { value: "S2", label: "Magister (S2)" },
];

const RELATION_OPTIONS = [
  { value: "Pasangan", label: "Suami / Istri" },
  { value: "Orang Tua", label: "Orang Tua" },
  { value: "Saudara Kandung", label: "Saudara Kandung" },
  { value: "Lainnya", label: "Lainnya" },
];

const onboardingSchema = z
  .object({
    nip: z.string().trim().min(1, "NIP wajib diisi."),
    name: z.string().trim().min(1, "Nama lengkap sesuai KTP wajib diisi."),
    nik: z
      .string()
      .trim()
      .regex(/^\d{16}$/, "NIK KTP wajib 16 digit angka."),
    email: z
      .string()
      .trim()
      .email("Format email tidak valid.")
      .or(z.literal("")),
    phone: z.string().trim().min(8, "Nomor telepon wajib diisi."),
    employmentStatus: z.string().trim().min(1, "Status kerja wajib dipilih."),
    role: z.string().trim().min(1, "Jabatan wajib diisi."),
    department: z.string().trim().min(1, "Divisi / unit wajib diisi."),
    branch: z.string().trim().min(1, "Cabang / client site wajib diisi."),
    joinDate: z.string().trim().min(1, "Tanggal bergabung wajib diisi."),
    contractEndDate: z.string().trim(),
    supervisorName: z.string().trim(),
    ptkpCode: z.string().trim(),
    npwp: z.string().trim(),
    payrollSchedule: z.string().trim(),
    bankName: z.string().trim(),
    bankAccountNumber: z.string().trim(),
    bankAccountHolder: z.string().trim(),
    bpjsKesehatan: z.string().trim(),
    bpjsKetenagakerjaan: z.string().trim(),
    domicileAddress: z.string().trim(),
    city: z.string().trim(),
    postalCode: z.string().trim(),
    emergencyContactName: z.string().trim(),
    emergencyContactRelation: z.string().trim(),
    emergencyContactPhone: z.string().trim(),
    lastEducationLevel: z.string().trim(),
    lastEducationInstitution: z.string().trim(),
    lastEducationMajor: z.string().trim(),
    graduationYear: z.string().trim(),
    notes: z.string().trim(),
  })
  .refine(
    (data) =>
      data.employmentStatus !== "probation" || data.contractEndDate.length > 0,
    {
      message: "Tanggal akhir kontrak wajib diisi untuk PKWT / Probation.",
      path: ["contractEndDate"],
    },
  );

const DEFAULT_VALUES: EmployeeOnboardingFormValues = {
  nip: "",
  name: "",
  nik: "",
  email: "",
  phone: "",
  employmentStatus: "probation",
  role: "",
  department: "",
  branch: "",
  joinDate: "",
  contractEndDate: "",
  supervisorName: "",
  ptkpCode: "TK/0",
  npwp: "",
  payrollSchedule: "monthly",
  bankName: "",
  bankAccountNumber: "",
  bankAccountHolder: "",
  bpjsKesehatan: "",
  bpjsKetenagakerjaan: "",
  domicileAddress: "",
  city: "",
  postalCode: "",
  emergencyContactName: "",
  emergencyContactRelation: "",
  emergencyContactPhone: "",
  lastEducationLevel: "",
  lastEducationInstitution: "",
  lastEducationMajor: "",
  graduationYear: "",
  notes: "",
};

export const EmployeeOnboardingModal = (
  props: EmployeeOnboardingModalProps,
) => {
  // Props
  const { modalKey, isSubmitting = false, onSubmitOnboarding } = props;

  // Hooks
  const isSmallViewport = useIsSmallViewport();
  const { isOpen, open, close } = usePopDisclosure({ modalKey });
  const {
    control,
    register,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeOnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // States
  const [step, setStep] = useState(0);

  // Derived Values
  const selectedStatus = useWatch({ control, name: "employmentStatus" });
  const activeStep = ONBOARDING_STEPS[step];
  const isFirstStep = step === 0;
  const isLastStep = step === ONBOARDING_STEPS.length - 1;
  const progressValue = ((step + 1) / ONBOARDING_STEPS.length) * 100;

  // Handlers
  const handleClose = () => {
    reset(DEFAULT_VALUES);
    setStep(0);
    close();
  };

  const handleGoToStep = async (nextStep: number) => {
    if (nextStep === step) return;
    if (nextStep > 0 && step === 0) {
      const valid = await trigger(STEP_1_FIELDS);
      if (!valid) return;
    }
    setStep(Math.max(0, Math.min(ONBOARDING_STEPS.length - 1, nextStep)));
  };

  const submitForm = handleSubmit(async (values) => {
    await onSubmitOnboarding(values);
    reset(DEFAULT_VALUES);
    setStep(0);
    close();
  });

  const handleQuickSave = async () => {
    const valid = await trigger(STEP_1_FIELDS);
    if (!valid) {
      setStep(0);
      return;
    }
    await submitForm();
  };

  return (
    <Modal.Root
      modalKey={modalKey}
      opened={isOpen}
      open={open}
      close={handleClose}
      size={isSmallViewport ? "full" : "4xl"}
      dialogClickOriginAnimation={true}
      drawerPlacement={"end"}
      drawerSwipeToDismiss={false}
    >
      <Modal.Content
        display={"flex"}
        flexDir={"column"}
        overflow={"clip"}
        h={isSmallViewport ? "full" : "min(680px, 85vh)"}
        bg={isSmallViewport ? "bg.canvas" : undefined}
        border={isSmallViewport ? "none" : undefined}
        pb={isSmallViewport ? 0 : undefined}
      >
        <Modal.Body
          display={"flex"}
          flexDir={"column"}
          overflow={"hidden"}
          p={0}
        >
          <HStack flex={1} h={"full"} minH={0} overflow={"clip"}>
            {/* Desktop Split Rail — Vertical Stepper (Rippling / Deel pattern) */}
            <VStack
              display={{ base: "none", lg: "flex" }}
              w={"264px"}
              h={"full"}
              flexShrink={0}
              bg={"bg.body"}
              p={6}
              justify={"space-between"}
              gap={6}
              overflow={"hidden"}
            >
              <VStack gap={6} w={"full"} minH={0} overflow={"hidden"}>
                <VStack gap={1} w={"full"}>
                  <P fontSize={"lg"} fontWeight={"semibold"} lineClamp={1}>
                    {"Tambah Karyawan"}
                  </P>

                  <P fontSize={"sm"} color={"fg.subtle"}>
                    {"Hanya Langkah 1 yang wajib diisi saat onboarding awal."}
                  </P>
                </VStack>

                <Steps.Root
                  orientation={"vertical"}
                  step={step}
                  count={ONBOARDING_STEPS.length}
                  onStepChange={(e) => {
                    void handleGoToStep(e.step);
                  }}
                  w={"full"}
                >
                  <Steps.List w={"full"}>
                    {ONBOARDING_STEPS.map((item, idx) => (
                      <Steps.Item key={item.title} index={idx} w={"full"}>
                        <Steps.Trigger
                          w={"full"}
                          cursor={"pointer"}
                          textAlign={"left"}
                          alignItems={"flex-start"}
                          gap={3}
                        >
                          <Steps.Indicator flexShrink={0} />

                          <VStack flex={1} minW={0} gap={1}>
                            <Steps.Title fontWeight={"medium"} lineClamp={1}>
                              {item.title}
                            </Steps.Title>

                            <Steps.Description
                              fontSize={"sm"}
                              color={"fg.subtle"}
                              lineClamp={1}
                            >
                              {item.shortDesc}
                            </Steps.Description>
                          </VStack>
                        </Steps.Trigger>

                        {idx < ONBOARDING_STEPS.length - 1 && (
                          <Steps.Separator />
                        )}
                      </Steps.Item>
                    ))}
                  </Steps.List>
                </Steps.Root>
              </VStack>

              <VStack gap={2} w={"full"} flexShrink={0}>
                <HStack justify={"space-between"} align={"center"} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {`Langkah ${step + 1} dari ${ONBOARDING_STEPS.length}`}
                  </P>

                  <P
                    fontSize={"sm"}
                    color={"fg.subtle"}
                    fontVariantNumeric={"tabular-nums"}
                  >
                    {`${Math.round(progressValue)}%`}
                  </P>
                </HStack>

                <Progress.Root value={progressValue}>
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
              </VStack>
            </VStack>

            {/* Main Content Panel */}
            <VStack
              flex={1}
              minW={0}
              h={"full"}
              overflow={"hidden"}
              bg={"bg.canvas"}
            >
              {/* Top Header */}
              <HStack
                w={"full"}
                minH={"headerH"}
                px={{ base: 4, lg: 6 }}
                pr={"56px"}
                py={4}
                align={"center"}
                justify={"space-between"}
                gap={3}
                flexShrink={0}
                pos={"relative"}
              >
                <HStack
                  gap={2}
                  align={"center"}
                  minW={0}
                  display={{ base: "none", lg: "flex" }}
                >
                  <P fontSize={"lg"} fontWeight={"semibold"} lineClamp={1}>
                    {activeStep.title}
                  </P>

                  <Badge
                    variant={"subtle"}
                    colorPalette={isFirstStep ? "blue" : "neutral"}
                    flexShrink={0}
                  >
                    {activeStep.badge}
                  </Badge>
                </HStack>

                <VStack gap={1} minW={0} display={{ base: "flex", lg: "none" }}>
                  <P fontSize={"lg"} fontWeight={"semibold"} lineClamp={1}>
                    {"Tambah Karyawan"}
                  </P>
                </VStack>

                <Modal.CloseButton />
              </HStack>

              {/* Compact Mobile & Tablet Progress Bar */}
              <VStack
                display={{ base: "flex", lg: "none" }}
                gap={2}
                px={{ base: 4, lg: 6 }}
                pb={3}
                w={"full"}
                flexShrink={0}
              >
                <HStack justify={"space-between"} align={"center"} gap={2}>
                  <HStack gap={2} align={"center"} minW={0}>
                    <P fontSize={"sm"} color={"fg.muted"} flexShrink={0}>
                      {`${step + 1}/${ONBOARDING_STEPS.length}`}
                    </P>

                    <P fontWeight={"semibold"} lineClamp={1}>
                      {activeStep.title}
                    </P>
                  </HStack>

                  <Badge
                    variant={"subtle"}
                    colorPalette={isFirstStep ? "blue" : "neutral"}
                    flexShrink={0}
                  >
                    {activeStep.badge}
                  </Badge>
                </HStack>

                <Progress.Root value={progressValue}>
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
              </VStack>

              {/* Scrollable Step Form Body */}
              <VScrollContainer
                flex={1}
                minH={0}
                w={"full"}
                px={{ base: 4, lg: 6 }}
                pt={1}
                pb={6}
              >
                <VStack gap={6} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"} mx={4}>
                    {activeStep.helper}
                  </P>

                  {step === 0 && (
                    <VStack gap={6} w={"full"}>
                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Identitas Pribadi & Kontak"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"NIP"}
                              invalid={Boolean(errors.nip)}
                              errorText={errors.nip?.message}
                              w={"full"}
                            >
                              <Input
                                {...register("nip")}
                                placeholder={"EXM-2026-0401"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"NIK KTP (16 Digit)"}
                              invalid={Boolean(errors.nik)}
                              errorText={errors.nik?.message}
                              w={"full"}
                            >
                              <Input
                                {...register("nik")}
                                inputMode={"numeric"}
                                maxLength={16}
                                placeholder={"3171041208930001"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Nama Lengkap (Sesuai KTP)"}
                              invalid={Boolean(errors.name)}
                              errorText={errors.name?.message}
                              w={"full"}
                            >
                              <Input {...register("name")} w={"full"} />
                            </Field>

                            <Field
                              label={"Nomor Telepon / WhatsApp"}
                              invalid={Boolean(errors.phone)}
                              errorText={errors.phone?.message}
                              w={"full"}
                            >
                              <Input
                                {...register("phone")}
                                placeholder={"081234567890"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Email"}
                              optional={true}
                              invalid={Boolean(errors.email)}
                              errorText={errors.email?.message}
                              w={"full"}
                            >
                              <Input
                                {...register("email")}
                                type={"email"}
                                placeholder={"nama@perusahaan.co.id"}
                                w={"full"}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>

                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Penempatan & Status Kerja"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"Status Kerja"}
                              invalid={Boolean(errors.employmentStatus)}
                              errorText={errors.employmentStatus?.message}
                              w={"full"}
                            >
                              <Controller
                                name={"employmentStatus"}
                                control={control}
                                render={({ field }) => (
                                  <FocusSelectInput
                                    modalKey={`${modalKey}.employmentStatus`}
                                    options={EMPLOYMENT_OPTIONS}
                                    value={field.value}
                                    clearable={false}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "probation")
                                    }
                                  />
                                )}
                              />
                            </Field>

                            <Field
                              label={"Jabatan"}
                              invalid={Boolean(errors.role)}
                              errorText={errors.role?.message}
                              w={"full"}
                            >
                              <Input {...register("role")} w={"full"} />
                            </Field>

                            <Field
                              label={"Divisi / Unit"}
                              invalid={Boolean(errors.department)}
                              errorText={errors.department?.message}
                              w={"full"}
                            >
                              <Input {...register("department")} w={"full"} />
                            </Field>

                            <Field
                              label={"Cabang / Client Site"}
                              invalid={Boolean(errors.branch)}
                              errorText={errors.branch?.message}
                              w={"full"}
                            >
                              <Input {...register("branch")} w={"full"} />
                            </Field>

                            <Field
                              label={"Atasan Langsung"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("supervisorName")}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Tanggal Bergabung"}
                              invalid={Boolean(errors.joinDate)}
                              errorText={errors.joinDate?.message}
                              w={"full"}
                            >
                              <Controller
                                name={"joinDate"}
                                control={control}
                                render={({ field }) => (
                                  <DateInput
                                    modalKey={`${modalKey}.joinDate`}
                                    value={field.value || null}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "")
                                    }
                                  />
                                )}
                              />
                            </Field>

                            <Field
                              label={"Tanggal Akhir Kontrak"}
                              optional={selectedStatus !== "probation"}
                              invalid={Boolean(errors.contractEndDate)}
                              errorText={errors.contractEndDate?.message}
                              w={"full"}
                            >
                              <Controller
                                name={"contractEndDate"}
                                control={control}
                                render={({ field }) => (
                                  <DateInput
                                    modalKey={`${modalKey}.contractEndDate`}
                                    value={field.value || null}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "")
                                    }
                                  />
                                )}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>
                    </VStack>
                  )}

                  {step === 1 && (
                    <VStack gap={6} w={"full"}>
                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Pajak & Jadwal Gaji"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"Status PTKP"}
                              optional={true}
                              w={"full"}
                            >
                              <Controller
                                name={"ptkpCode"}
                                control={control}
                                render={({ field }) => (
                                  <FocusSelectInput
                                    modalKey={`${modalKey}.ptkpCode`}
                                    options={PTKP_OPTIONS}
                                    value={field.value}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "")
                                    }
                                  />
                                )}
                              />
                            </Field>

                            <Field
                              label={"NPWP (atau padanan NIK)"}
                              optional={true}
                              w={"full"}
                            >
                              <Input {...register("npwp")} w={"full"} />
                            </Field>

                            <Field
                              label={"Jadwal Penggajian"}
                              optional={true}
                              w={"full"}
                            >
                              <Controller
                                name={"payrollSchedule"}
                                control={control}
                                render={({ field }) => (
                                  <FocusSelectInput
                                    modalKey={`${modalKey}.payrollSchedule`}
                                    options={PAYROLL_SCHEDULE_OPTIONS}
                                    value={field.value}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "")
                                    }
                                  />
                                )}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>

                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Rekening Bank"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"Nama Bank"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("bankName")}
                                placeholder={"BCA / Mandiri / BRI"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Nomor Rekening"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("bankAccountNumber")}
                                inputMode={"numeric"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Nama Pemilik Rekening"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("bankAccountHolder")}
                                w={"full"}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>

                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"BPJS"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"No. BPJS Kesehatan"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("bpjsKesehatan")}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"No. BPJS Ketenagakerjaan"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("bpjsKetenagakerjaan")}
                                w={"full"}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>
                    </VStack>
                  )}

                  {step === 2 && (
                    <VStack gap={6} w={"full"}>
                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Alamat Domisili"}
                        </P>

                        <Container.Body p={4}>
                          <VStack gap={4} w={"full"}>
                            <SimpleGrid
                              columns={{ base: 1, md: 2 }}
                              gap={4}
                              w={"full"}
                            >
                              <Field
                                label={"Kota / Kabupaten"}
                                optional={true}
                                w={"full"}
                              >
                                <Input {...register("city")} w={"full"} />
                              </Field>

                              <Field
                                label={"Kode Pos"}
                                optional={true}
                                w={"full"}
                              >
                                <Input
                                  {...register("postalCode")}
                                  inputMode={"numeric"}
                                  w={"full"}
                                />
                              </Field>
                            </SimpleGrid>

                            <Field
                              label={"Alamat Lengkap"}
                              optional={true}
                              w={"full"}
                            >
                              <Textarea
                                {...register("domicileAddress")}
                                w={"full"}
                              />
                            </Field>
                          </VStack>
                        </Container.Body>
                      </Container.Root>

                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Kontak Darurat"}
                        </P>

                        <Container.Body p={4}>
                          <VStack gap={4} w={"full"}>
                            <Field
                              label={"Nama Kontak Darurat"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("emergencyContactName")}
                                w={"full"}
                              />
                            </Field>

                            <SimpleGrid
                              columns={{ base: 1, md: 2 }}
                              gap={4}
                              w={"full"}
                            >
                              <Field
                                label={"Hubungan"}
                                optional={true}
                                w={"full"}
                              >
                                <Controller
                                  name={"emergencyContactRelation"}
                                  control={control}
                                  render={({ field }) => (
                                    <FocusSelectInput
                                      modalKey={`${modalKey}.emergencyContactRelation`}
                                      options={RELATION_OPTIONS}
                                      value={field.value}
                                      onValueChange={(val) =>
                                        field.onChange(val ?? "")
                                      }
                                    />
                                  )}
                                />
                              </Field>

                              <Field
                                label={"Telepon Darurat"}
                                optional={true}
                                w={"full"}
                              >
                                <Input
                                  {...register("emergencyContactPhone")}
                                  w={"full"}
                                />
                              </Field>
                            </SimpleGrid>
                          </VStack>
                        </Container.Body>
                      </Container.Root>
                    </VStack>
                  )}

                  {step === 3 && (
                    <VStack gap={6} w={"full"}>
                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Pendidikan Terakhir"}
                        </P>

                        <Container.Body p={4}>
                          <SimpleGrid
                            columns={{ base: 1, md: 2 }}
                            gap={4}
                            w={"full"}
                          >
                            <Field
                              label={"Jenjang Pendidikan"}
                              optional={true}
                              w={"full"}
                            >
                              <Controller
                                name={"lastEducationLevel"}
                                control={control}
                                render={({ field }) => (
                                  <FocusSelectInput
                                    modalKey={`${modalKey}.lastEducationLevel`}
                                    options={EDUCATION_OPTIONS}
                                    value={field.value}
                                    onValueChange={(val) =>
                                      field.onChange(val ?? "")
                                    }
                                  />
                                )}
                              />
                            </Field>

                            <Field
                              label={"Tahun Lulus"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("graduationYear")}
                                inputMode={"numeric"}
                                maxLength={4}
                                placeholder={"2020"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Institusi / Universitas"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("lastEducationInstitution")}
                                placeholder={"Universitas Dian Nuswantoro"}
                                w={"full"}
                              />
                            </Field>

                            <Field
                              label={"Jurusan / Program Studi"}
                              optional={true}
                              w={"full"}
                            >
                              <Input
                                {...register("lastEducationMajor")}
                                placeholder={"Teknik Informatika"}
                                w={"full"}
                              />
                            </Field>
                          </SimpleGrid>
                        </Container.Body>
                      </Container.Root>

                      <Container.Root gap={2}>
                        <P
                          fontSize={"sm"}
                          fontWeight={"semibold"}
                          color={"fg.muted"}
                          mx={4}
                        >
                          {"Catatan Tambahan"}
                        </P>

                        <Container.Body p={4}>
                          <Field
                            label={"Catatan Penempatan / Sertifikasi"}
                            optional={true}
                            w={"full"}
                          >
                            <Textarea {...register("notes")} w={"full"} />
                          </Field>
                        </Container.Body>
                      </Container.Root>
                    </VStack>
                  )}
                </VStack>
              </VScrollContainer>

              {/* Responsive Pinned Footer Actions (transparent on bg.canvas) */}
              <VStack
                w={"full"}
                px={{ base: 4, lg: 6 }}
                py={4}
                flexShrink={0}
                gap={2}
              >
                {/* Mobile stacked thumb-friendly footer */}
                {isSmallViewport && (
                  <>
                    {!isLastStep && (
                      <Button
                        type={"button"}
                        primary={true}
                        w={"full"}
                        onClick={() => {
                          void handleGoToStep(step + 1);
                        }}
                      >
                        {"Lanjut"}
                        <AppIcon icon={CaretRightIcon} />
                      </Button>
                    )}

                    {isLastStep && (
                      <Button
                        type={"button"}
                        primary={true}
                        w={"full"}
                        loading={isSubmitting}
                        onClick={() => {
                          void submitForm();
                        }}
                      >
                        <AppIcon icon={CheckIcon} />
                        {"Simpan Karyawan"}
                      </Button>
                    )}

                    <HStack gap={2} w={"full"}>
                      {isFirstStep && (
                        <Button
                          type={"button"}
                          variant={"outline"}
                          flex={1}
                          disabled={isSubmitting}
                          onClick={handleClose}
                        >
                          {"Batal"}
                        </Button>
                      )}

                      {!isFirstStep && (
                        <Button
                          type={"button"}
                          variant={"outline"}
                          flex={1}
                          disabled={isSubmitting}
                          onClick={() => {
                            void handleGoToStep(step - 1);
                          }}
                        >
                          <AppIcon icon={CaretLeftIcon} />
                          {"Kembali"}
                        </Button>
                      )}

                      {!isLastStep && (
                        <Button
                          type={"button"}
                          variant={"ghost"}
                          flex={1}
                          loading={isSubmitting}
                          onClick={() => {
                            void handleQuickSave();
                          }}
                        >
                          {"Lengkapi Nanti"}
                        </Button>
                      )}
                    </HStack>
                  </>
                )}

                {/* Desktop & tablet single-row balanced footer */}
                {!isSmallViewport && (
                  <HStack
                    justify={"space-between"}
                    align={"center"}
                    w={"full"}
                    gap={3}
                  >
                    {isFirstStep && (
                      <Button
                        type={"button"}
                        variant={"ghost"}
                        disabled={isSubmitting}
                        onClick={handleClose}
                      >
                        {"Batal"}
                      </Button>
                    )}

                    {!isFirstStep && (
                      <Button
                        type={"button"}
                        variant={"ghost"}
                        disabled={isSubmitting}
                        onClick={() => {
                          void handleGoToStep(step - 1);
                        }}
                      >
                        <AppIcon icon={CaretLeftIcon} />
                        {"Kembali"}
                      </Button>
                    )}

                    <HStack gap={2} flexShrink={0}>
                      {!isLastStep && (
                        <Button
                          type={"button"}
                          variant={"outline"}
                          loading={isSubmitting}
                          onClick={() => {
                            void handleQuickSave();
                          }}
                        >
                          {"Lengkapi Nanti"}
                        </Button>
                      )}

                      {!isLastStep && (
                        <Button
                          type={"button"}
                          primary={true}
                          onClick={() => {
                            void handleGoToStep(step + 1);
                          }}
                        >
                          {"Lanjut"}
                          <AppIcon icon={CaretRightIcon} />
                        </Button>
                      )}

                      {isLastStep && (
                        <Button
                          type={"button"}
                          primary={true}
                          loading={isSubmitting}
                          onClick={() => {
                            void submitForm();
                          }}
                        >
                          <AppIcon icon={CheckIcon} />
                          {"Simpan Karyawan"}
                        </Button>
                      )}
                    </HStack>
                  </HStack>
                )}
              </VStack>
            </VStack>
          </HStack>
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
};
