// src/features/hr/components/employee-onboarding/employee-onboarding.steps.tsx

import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { Field } from "@/design-system/components/input/field/field";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { EmployeeOnboardingSection } from "@/features/hr/components/employee-onboarding/employee-onboarding.section";
import {
  ONBOARDING_EDUCATION_OPTIONS,
  ONBOARDING_EMPLOYMENT_OPTIONS,
  ONBOARDING_PAYROLL_SCHEDULE_OPTIONS,
  ONBOARDING_PTKP_OPTIONS,
  ONBOARDING_RELATION_OPTIONS,
} from "@/features/hr/constants/employee-onboarding.constant";
import type { EmployeeOnboardingStepFormProps } from "@/features/hr/types/employee-submenus.type";
import { Controller } from "react-hook-form";

export const IdentityWorkStep = (props: EmployeeOnboardingStepFormProps) => {
  // Props
  const { modalKey, control, register, errors, selectedStatus } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeOnboardingSection title={"Identitas Pribadi & Kontak"}>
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
        </SimpleGrid>
      </EmployeeOnboardingSection>

      <EmployeeOnboardingSection title={"Penempatan & Status Kerja"}>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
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
                  options={ONBOARDING_EMPLOYMENT_OPTIONS}
                  value={field.value}
                  clearable={false}
                  onValueChange={(val) => field.onChange(val ?? "probation")}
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
      </EmployeeOnboardingSection>
    </VStack>
  );
};

export const PayrollBpjsStep = (props: EmployeeOnboardingStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeOnboardingSection title={"Pajak & Jadwal Gaji"}>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
          <Field label={"Status PTKP"} optional={true} w={"full"}>
            <Controller
              name={"ptkpCode"}
              control={control}
              render={({ field }) => (
                <FocusSelectInput
                  modalKey={`${modalKey}.ptkpCode`}
                  options={ONBOARDING_PTKP_OPTIONS}
                  value={field.value}
                  onValueChange={(val) => field.onChange(val ?? "")}
                />
              )}
            />
          </Field>

          <Field label={"NPWP (atau padanan NIK)"} optional={true} w={"full"}>
            <Input {...register("npwp")} w={"full"} />
          </Field>

          <Field label={"Jadwal Penggajian"} optional={true} w={"full"}>
            <Controller
              name={"payrollSchedule"}
              control={control}
              render={({ field }) => (
                <FocusSelectInput
                  modalKey={`${modalKey}.payrollSchedule`}
                  options={ONBOARDING_PAYROLL_SCHEDULE_OPTIONS}
                  value={field.value}
                  onValueChange={(val) => field.onChange(val ?? "")}
                />
              )}
            />
          </Field>
        </SimpleGrid>
      </EmployeeOnboardingSection>

      <EmployeeOnboardingSection title={"Rekening Bank"}>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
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

          <Field label={"Nama Pemilik Rekening"} optional={true} w={"full"}>
            <Input {...register("bankAccountHolder")} w={"full"} />
          </Field>
        </SimpleGrid>
      </EmployeeOnboardingSection>

      <EmployeeOnboardingSection title={"BPJS"}>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
          <Field label={"No. BPJS Kesehatan"} optional={true} w={"full"}>
            <Input {...register("bpjsKesehatan")} w={"full"} />
          </Field>

          <Field label={"No. BPJS Ketenagakerjaan"} optional={true} w={"full"}>
            <Input {...register("bpjsKetenagakerjaan")} w={"full"} />
          </Field>
        </SimpleGrid>
      </EmployeeOnboardingSection>
    </VStack>
  );
};

export const DomicileEmergencyStep = (
  props: EmployeeOnboardingStepFormProps,
) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeOnboardingSection title={"Alamat Domisili"}>
        <VStack gap={4} w={"full"}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
            <Field label={"Kota / Kabupaten"} optional={true} w={"full"}>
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

          <Field label={"Alamat Lengkap"} optional={true} w={"full"}>
            <Textarea {...register("domicileAddress")} w={"full"} />
          </Field>
        </VStack>
      </EmployeeOnboardingSection>

      <EmployeeOnboardingSection title={"Kontak Darurat"}>
        <VStack gap={4} w={"full"}>
          <Field label={"Nama Kontak Darurat"} optional={true} w={"full"}>
            <Input {...register("emergencyContactName")} w={"full"} />
          </Field>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
            <Field label={"Hubungan"} optional={true} w={"full"}>
              <Controller
                name={"emergencyContactRelation"}
                control={control}
                render={({ field }) => (
                  <FocusSelectInput
                    modalKey={`${modalKey}.emergencyContactRelation`}
                    options={ONBOARDING_RELATION_OPTIONS}
                    value={field.value}
                    onValueChange={(val) => field.onChange(val ?? "")}
                  />
                )}
              />
            </Field>

            <Field label={"Telepon Darurat"} optional={true} w={"full"}>
              <Input {...register("emergencyContactPhone")} w={"full"} />
            </Field>
          </SimpleGrid>
        </VStack>
      </EmployeeOnboardingSection>
    </VStack>
  );
};

export const EducationNotesStep = (props: EmployeeOnboardingStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeOnboardingSection title={"Pendidikan Terakhir"}>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w={"full"}>
          <Field label={"Jenjang Pendidikan"} optional={true} w={"full"}>
            <Controller
              name={"lastEducationLevel"}
              control={control}
              render={({ field }) => (
                <FocusSelectInput
                  modalKey={`${modalKey}.lastEducationLevel`}
                  options={ONBOARDING_EDUCATION_OPTIONS}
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

          <Field label={"Institusi / Universitas"} optional={true} w={"full"}>
            <Input
              {...register("lastEducationInstitution")}
              placeholder={"Universitas Dian Nuswantoro"}
              w={"full"}
            />
          </Field>

          <Field label={"Jurusan / Program Studi"} optional={true} w={"full"}>
            <Input
              {...register("lastEducationMajor")}
              placeholder={"Teknik Informatika"}
              w={"full"}
            />
          </Field>
        </SimpleGrid>
      </EmployeeOnboardingSection>

      <EmployeeOnboardingSection title={"Catatan Tambahan"}>
        <Field
          label={"Catatan Penempatan / Sertifikasi"}
          optional={true}
          w={"full"}
        >
          <Textarea {...register("notes")} w={"full"} />
        </Field>
      </EmployeeOnboardingSection>
    </VStack>
  );
};

