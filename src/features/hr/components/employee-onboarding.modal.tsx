// src/features/hr/components/employee-onboarding.modal.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Steps } from "@/design-system/components/disclosure/steps/steps";
import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import type {
  EmployeeOnboardingFormValues,
  EmployeeOnboardingModalProps,
} from "@/features/hr/types/employee-submenus.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

const ONBOARDING_STEPS = [
  { title: "Identitas & Kerja", badge: "Wajib" },
  { title: "Payroll & BPJS", badge: "Opsional" },
  { title: "Domisili & Darurat", badge: "Opsional" },
  { title: "Pendidikan", badge: "Opsional" },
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
  const isLastStep = step === ONBOARDING_STEPS.length - 1;

  // Handlers
  const handleClose = () => {
    reset(DEFAULT_VALUES);
    setStep(0);
    close();
  };

  const handleNextStep = async () => {
    if (step === 0) {
      const valid = await trigger(STEP_1_FIELDS);
      if (!valid) return;
    }
    setStep((prev) => Math.min(ONBOARDING_STEPS.length - 1, prev + 1));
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
      size={"lg"}
    >
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>{"Tambah Karyawan Baru"}</Modal.Title>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body>
          <VStack gap={5} w={"full"}>
            <Steps.Root
              step={step}
              count={ONBOARDING_STEPS.length}
              onStepChange={async (e) => {
                if (e.step > 0 && step === 0) {
                  const valid = await trigger(STEP_1_FIELDS);
                  if (!valid) return;
                }
                setStep(e.step);
              }}
              w={"full"}
            >
              <Steps.List gap={2}>
                {ONBOARDING_STEPS.map((item, idx) => (
                  <Steps.Item key={item.title} index={idx}>
                    <Steps.Trigger>
                      <Steps.Indicator />

                      <VStack align={"start"} gap={1}>
                        <Steps.Title>{item.title}</Steps.Title>

                        <Badge
                          variant={"subtle"}
                          colorPalette={idx === 0 ? "blue" : "neutral"}
                        >
                          {item.badge}
                        </Badge>
                      </VStack>
                    </Steps.Trigger>

                    <Steps.Separator />
                  </Steps.Item>
                ))}
              </Steps.List>

              <Steps.Content index={0} pt={5}>
                <VStack gap={4} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {
                      "Isi data minimum hari pertama agar karyawan langsung terdaftar di direktori, absensi, dan kontrak."
                    }
                  </P>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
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

                    <Field label={"Atasan Langsung"} optional={true} w={"full"}>
                      <Input {...register("supervisorName")} w={"full"} />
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
                            onValueChange={(val) => field.onChange(val ?? "")}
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
                            onValueChange={(val) => field.onChange(val ?? "")}
                          />
                        )}
                      />
                    </Field>
                  </SimpleGrid>
                </VStack>
              </Steps.Content>

              <Steps.Content index={1} pt={5}>
                <VStack gap={4} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {
                      "Seluruh data payroll, pajak (PPh 21 TER), dan BPJS bersifat opsional saat onboarding — dapat dilengkapi sebelum tutup buku payroll."
                    }
                  </P>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
                    <Field label={"Status PTKP"} optional={true} w={"full"}>
                      <Controller
                        name={"ptkpCode"}
                        control={control}
                        render={({ field }) => (
                          <FocusSelectInput
                            modalKey={`${modalKey}.ptkpCode`}
                            options={PTKP_OPTIONS}
                            value={field.value}
                            onValueChange={(val) => field.onChange(val ?? "")}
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
                            onValueChange={(val) => field.onChange(val ?? "")}
                          />
                        )}
                      />
                    </Field>

                    <Field label={"Nama Bank"} optional={true} w={"full"}>
                      <Input
                        {...register("bankName")}
                        placeholder={"BCA / Mandiri / BRI"}
                        w={"full"}
                      />
                    </Field>

                    <Field label={"Nomor Rekening"} optional={true} w={"full"}>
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
                      <Input {...register("bankAccountHolder")} w={"full"} />
                    </Field>

                    <Field
                      label={"No. BPJS Kesehatan"}
                      optional={true}
                      w={"full"}
                    >
                      <Input {...register("bpjsKesehatan")} w={"full"} />
                    </Field>

                    <Field
                      label={"No. BPJS Ketenagakerjaan"}
                      optional={true}
                      w={"full"}
                    >
                      <Input {...register("bpjsKetenagakerjaan")} w={"full"} />
                    </Field>
                  </SimpleGrid>
                </VStack>
              </Steps.Content>

              <Steps.Content index={2} pt={5}>
                <VStack gap={4} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {
                      "Lengkapi alamat domisili dan kontak darurat yang dapat dihubungi dalam keadaan mendesak."
                    }
                  </P>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
                    <Field
                      label={"Kota / Kabupaten"}
                      optional={true}
                      w={"full"}
                    >
                      <Input {...register("city")} w={"full"} />
                    </Field>

                    <Field label={"Kode Pos"} optional={true} w={"full"}>
                      <Input
                        {...register("postalCode")}
                        inputMode={"numeric"}
                        w={"full"}
                      />
                    </Field>
                  </SimpleGrid>

                  <Field label={"Alamat Domisili"} optional={true} w={"full"}>
                    <Textarea {...register("domicileAddress")} w={"full"} />
                  </Field>

                  <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} w={"full"}>
                    <Field
                      label={"Nama Kontak Darurat"}
                      optional={true}
                      w={"full"}
                    >
                      <Input {...register("emergencyContactName")} w={"full"} />
                    </Field>

                    <Field label={"Hubungan"} optional={true} w={"full"}>
                      <Controller
                        name={"emergencyContactRelation"}
                        control={control}
                        render={({ field }) => (
                          <FocusSelectInput
                            modalKey={`${modalKey}.emergencyContactRelation`}
                            options={RELATION_OPTIONS}
                            value={field.value}
                            onValueChange={(val) => field.onChange(val ?? "")}
                          />
                        )}
                      />
                    </Field>

                    <Field label={"Telepon Darurat"} optional={true} w={"full"}>
                      <Input
                        {...register("emergencyContactPhone")}
                        w={"full"}
                      />
                    </Field>
                  </SimpleGrid>
                </VStack>
              </Steps.Content>

              <Steps.Content index={3} pt={5}>
                <VStack gap={4} w={"full"}>
                  <P fontSize={"sm"} color={"fg.muted"}>
                    {
                      "Riwayat pendidikan terakhir serta catatan tambahan penempatan atau sertifikasi."
                    }
                  </P>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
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
                            onValueChange={(val) => field.onChange(val ?? "")}
                          />
                        )}
                      />
                    </Field>

                    <Field label={"Tahun Lulus"} optional={true} w={"full"}>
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

                  <Field label={"Catatan Tambahan"} optional={true} w={"full"}>
                    <Textarea {...register("notes")} w={"full"} />
                  </Field>
                </VStack>
              </Steps.Content>
            </Steps.Root>
          </VStack>
        </Modal.Body>

        <Modal.Footer>
          <HStack
            justify={"space-between"}
            w={"full"}
            gap={2}
            flexWrap={"wrap"}
          >
            <HStack gap={2}>
              {step > 0 && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                  disabled={isSubmitting}
                >
                  {"Kembali"}
                </Button>
              )}

              {step === 0 && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  onClick={handleClose}
                  disabled={isSubmitting}
                >
                  {"Batal"}
                </Button>
              )}
            </HStack>

            <HStack gap={2}>
              {!isLastStep && (
                <Button
                  type={"button"}
                  variant={"outline"}
                  loading={isSubmitting}
                  onClick={() => {
                    void handleQuickSave();
                  }}
                >
                  {"Simpan & Lengkapi Nanti"}
                </Button>
              )}

              {!isLastStep && (
                <Button
                  type={"button"}
                  primary={true}
                  onClick={() => {
                    void handleNextStep();
                  }}
                >
                  {"Lanjut"}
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
                  {"Simpan Karyawan"}
                </Button>
              )}
            </HStack>
          </HStack>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
};
