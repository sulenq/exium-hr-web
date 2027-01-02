// src/features/hr/components/employee-create/employee-create.steps.tsx

import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { EmployeeAvatarField } from "@/features/hr/components/employee-avatar-field";
import {
  EmployeeCreateRow,
  EmployeeCreateSection,
} from "@/features/hr/components/employee-create/employee-create.section";
import {
  CREATE_EDUCATION_OPTIONS,
  CREATE_EMPLOYMENT_OPTIONS,
  CREATE_PAYROLL_SCHEDULE_OPTIONS,
  CREATE_PTKP_OPTIONS,
  CREATE_RELATION_OPTIONS,
} from "@/features/hr/constants/employee-create.constant";
import type { EmployeeCreateStepFormProps } from "@/features/hr/types/employee-create.type";
import { Controller, useWatch } from "react-hook-form";

export const CreateIdentityWorkStep = (props: EmployeeCreateStepFormProps) => {
  // Props
  const { modalKey, control, register, errors } = props;

  // Derived Values
  const watchedName = useWatch({ control, name: "name" });

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection title={"Identitas Pribadi & Kontak"}>
        <EmployeeCreateRow label={"Foto Profil"}>
          <Controller
            name={"avatarUrl"}
            control={control}
            render={({ field }) => (
              <EmployeeAvatarField
                name={watchedName}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"NIP"} errorText={errors.nip?.message}>
          <Input
            {...register("nip")}
            placeholder={"EXM-2026-0401"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"NIK KTP"} errorText={errors.nik?.message}>
          <Input
            {...register("nik")}
            inputMode={"numeric"}
            maxLength={16}
            placeholder={"3171041208930001"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Nama Lengkap"}
          errorText={errors.name?.message}
        >
          <Input {...register("name")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Nomor Telepon"}
          errorText={errors.phone?.message}
        >
          <Input
            {...register("phone")}
            placeholder={"081234567890"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Email"} errorText={errors.email?.message}>
          <Input
            {...register("email")}
            type={"email"}
            placeholder={"nama@perusahaan.co.id"}
            w={"full"}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={"Penempatan & Status Kerja"}>
        <EmployeeCreateRow
          label={"Status Kerja"}
          errorText={errors.employmentStatus?.message}
        >
          <Controller
            name={"employmentStatus"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.employmentStatus`}
                options={CREATE_EMPLOYMENT_OPTIONS}
                value={field.value}
                clearable={false}
                onValueChange={(val) => field.onChange(val ?? "probation")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Jabatan"} errorText={errors.role?.message}>
          <Input {...register("role")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Divisi / Unit"}
          errorText={errors.department?.message}
        >
          <Input {...register("department")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Cabang / Client Site"}
          errorText={errors.branch?.message}
        >
          <Input {...register("branch")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Atasan Langsung"}>
          <Input {...register("supervisorName")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Tanggal Bergabung"}
          errorText={errors.joinDate?.message}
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
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={"Tanggal Akhir Kontrak"}
          errorText={errors.contractEndDate?.message}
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
        </EmployeeCreateRow>
      </EmployeeCreateSection>
    </VStack>
  );
};

export const CreatePayrollBpjsStep = (props: EmployeeCreateStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection title={"Pajak & Jadwal Gaji"}>
        <EmployeeCreateRow label={"Status PTKP"}>
          <Controller
            name={"ptkpCode"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.ptkpCode`}
                options={CREATE_PTKP_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"NPWP"}>
          <Input {...register("npwp")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Jadwal Penggajian"}>
          <Controller
            name={"payrollSchedule"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.payrollSchedule`}
                options={CREATE_PAYROLL_SCHEDULE_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={"Rekening Bank"}>
        <EmployeeCreateRow label={"Nama Bank"}>
          <Input
            {...register("bankName")}
            placeholder={"BCA / Mandiri / BRI"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Nomor Rekening"}>
          <Input
            {...register("bankAccountNumber")}
            inputMode={"numeric"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Pemilik Rekening"}>
          <Input {...register("bankAccountHolder")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={"BPJS"}>
        <EmployeeCreateRow label={"BPJS Kesehatan"}>
          <Input {...register("bpjsKesehatan")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"BPJS Ketenagakerjaan"}>
          <Input {...register("bpjsKetenagakerjaan")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>
    </VStack>
  );
};

export const CreateDomicileEmergencyStep = (
  props: EmployeeCreateStepFormProps,
) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection title={"Alamat Domisili"}>
        <EmployeeCreateRow label={"Kota / Kabupaten"}>
          <Input {...register("city")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Kode Pos"}>
          <Input {...register("postalCode")} inputMode={"numeric"} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Alamat Lengkap"} stacked={true}>
          <Textarea {...register("domicileAddress")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={"Kontak Darurat"}>
        <EmployeeCreateRow label={"Nama Kontak"}>
          <Input {...register("emergencyContactName")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Hubungan"}>
          <Controller
            name={"emergencyContactRelation"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.emergencyContactRelation`}
                options={CREATE_RELATION_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Telepon Darurat"}>
          <Input {...register("emergencyContactPhone")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>
    </VStack>
  );
};

export const CreateEducationNotesStep = (
  props: EmployeeCreateStepFormProps,
) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection title={"Pendidikan Terakhir"}>
        <EmployeeCreateRow label={"Jenjang"}>
          <Controller
            name={"lastEducationLevel"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.lastEducationLevel`}
                options={CREATE_EDUCATION_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Tahun Lulus"}>
          <Input
            {...register("graduationYear")}
            inputMode={"numeric"}
            maxLength={4}
            placeholder={"2020"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Institusi / Universitas"}>
          <Input
            {...register("lastEducationInstitution")}
            placeholder={"Universitas Dian Nuswantoro"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={"Jurusan"}>
          <Input
            {...register("lastEducationMajor")}
            placeholder={"Teknik Informatika"}
            w={"full"}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={"Catatan Tambahan"}>
        <EmployeeCreateRow label={"Catatan"} stacked={true}>
          <Textarea {...register("notes")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>
    </VStack>
  );
};
