// src/features/hr/components/employee-edit/employee-edit.steps.tsx

import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import { Input } from "@/design-system/components/input/input/input";
import { Textarea } from "@/design-system/components/input/textarea/textarea";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { EmployeeAvatarField } from "@/features/hr/components/employee-avatar-field";
import {
  EmployeeEditRow,
  EmployeeEditSection,
} from "@/features/hr/components/employee-edit/employee-edit.section";
import {
  EDIT_EDUCATION_OPTIONS,
  EDIT_EMPLOYMENT_OPTIONS,
  EDIT_PAYROLL_SCHEDULE_OPTIONS,
  EDIT_PTKP_OPTIONS,
  EDIT_RELATION_OPTIONS,
} from "@/features/hr/constants/employee-edit.constant";
import type { EmployeeEditStepFormProps } from "@/features/hr/types/employee-edit.type";
import { Controller, useWatch } from "react-hook-form";

export const EditIdentityWorkStep = (props: EmployeeEditStepFormProps) => {
  // Props
  const { modalKey, control, register, errors } = props;

  // Derived Values
  const watchedName = useWatch({ control, name: "name" });

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeEditSection title={"Identitas Pribadi & Akun"}>
        <EmployeeEditRow label={"Foto Profil"}>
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
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"NIP"} errorText={errors.nip?.message}>
          <Input {...register("nip")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Email Akun"} errorText={errors.email?.message}>
          <Input {...register("email")} type={"email"} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
          label={"Nama Lengkap"}
          errorText={errors.name?.message}
        >
          <Input {...register("name")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
          label={"Nomor Telepon"}
          errorText={errors.phone?.message}
        >
          <Input
            {...register("phone")}
            placeholder={"081234567890"}
            w={"full"}
          />
        </EmployeeEditRow>
      </EmployeeEditSection>

      <EmployeeEditSection title={"Penempatan & Status Kerja"}>
        <EmployeeEditRow
          label={"Status Kerja"}
          errorText={errors.employmentStatus?.message}
        >
          <Controller
            name={"employmentStatus"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.employmentStatus`}
                options={EDIT_EMPLOYMENT_OPTIONS}
                value={field.value}
                clearable={false}
                onValueChange={(val) => field.onChange(val ?? "active")}
              />
            )}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Jabatan"} errorText={errors.role?.message}>
          <Input {...register("role")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
          label={"Divisi / Unit"}
          errorText={errors.department?.message}
        >
          <Input {...register("department")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
          label={"Cabang / Client Site"}
          errorText={errors.branch?.message}
        >
          <Input {...register("branch")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Atasan Langsung"}>
          <Input {...register("supervisorName")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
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
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow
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
        </EmployeeEditRow>
      </EmployeeEditSection>
    </VStack>
  );
};

export const EditPayrollBpjsStep = (props: EmployeeEditStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeEditSection title={"Pajak & Jadwal Gaji"}>
        <EmployeeEditRow label={"Status PTKP"}>
          <Controller
            name={"ptkpCode"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.ptkpCode`}
                options={EDIT_PTKP_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"NPWP"}>
          <Input {...register("npwp")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Jadwal Penggajian"}>
          <Controller
            name={"payrollSchedule"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.payrollSchedule`}
                options={EDIT_PAYROLL_SCHEDULE_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeEditRow>
      </EmployeeEditSection>

      <EmployeeEditSection title={"Rekening Bank"}>
        <EmployeeEditRow label={"Nama Bank"}>
          <Input
            {...register("bankName")}
            placeholder={"BCA / Mandiri / BRI"}
            w={"full"}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Nomor Rekening"}>
          <Input
            {...register("bankAccountNumber")}
            inputMode={"numeric"}
            w={"full"}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Pemilik Rekening"}>
          <Input {...register("bankAccountHolder")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>

      <EmployeeEditSection title={"BPJS"}>
        <EmployeeEditRow label={"BPJS Kesehatan"}>
          <Input {...register("bpjsKesehatan")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"BPJS Ketenagakerjaan"}>
          <Input {...register("bpjsKetenagakerjaan")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>
    </VStack>
  );
};

export const EditDomicileEmergencyStep = (props: EmployeeEditStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeEditSection title={"Alamat Domisili"}>
        <EmployeeEditRow label={"Kota / Kabupaten"}>
          <Input {...register("city")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Kode Pos"}>
          <Input {...register("postalCode")} inputMode={"numeric"} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Alamat Lengkap"} stacked={true}>
          <Textarea {...register("domicileAddress")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>

      <EmployeeEditSection title={"Kontak Darurat"}>
        <EmployeeEditRow label={"Nama Kontak"}>
          <Input {...register("emergencyContactName")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Hubungan"}>
          <Controller
            name={"emergencyContactRelation"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.emergencyContactRelation`}
                options={EDIT_RELATION_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Telepon Darurat"}>
          <Input {...register("emergencyContactPhone")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>
    </VStack>
  );
};

export const EditEducationNotesStep = (props: EmployeeEditStepFormProps) => {
  // Props
  const { modalKey, control, register } = props;

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeEditSection title={"Pendidikan Terakhir"}>
        <EmployeeEditRow label={"Jenjang"}>
          <Controller
            name={"lastEducationLevel"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.lastEducationLevel`}
                options={EDIT_EDUCATION_OPTIONS}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Tahun Lulus"}>
          <Input
            {...register("graduationYear")}
            inputMode={"numeric"}
            maxLength={4}
            placeholder={"2020"}
            w={"full"}
          />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Institusi / Universitas"}>
          <Input {...register("lastEducationInstitution")} w={"full"} />
        </EmployeeEditRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeEditRow label={"Jurusan"}>
          <Input {...register("lastEducationMajor")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>

      <EmployeeEditSection title={"Catatan Tambahan"}>
        <EmployeeEditRow label={"Catatan"} stacked={true}>
          <Textarea {...register("notes")} w={"full"} />
        </EmployeeEditRow>
      </EmployeeEditSection>
    </VStack>
  );
};
