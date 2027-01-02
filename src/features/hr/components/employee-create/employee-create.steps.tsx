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
  getCreateEducationOptions,
  getCreateEmploymentOptions,
  getCreatePayrollScheduleOptions,
  getCreatePtkpOptions,
  getCreateRelationOptions,
} from "@/features/hr/constants/employee-create.constant";
import type { EmployeeCreateStepFormProps } from "@/features/hr/types/employee-create.type";
import { t } from "@/shared/libs/i18n";
import { Controller, useWatch } from "react-hook-form";

export const CreateIdentityWorkStep = (props: EmployeeCreateStepFormProps) => {
  // Props
  const { modalKey, control, register, errors } = props;

  // Derived Values
  const watchedName = useWatch({ control, name: "name" });
  const employmentOptions = getCreateEmploymentOptions();

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection
        title={t["hr.employee_form.sections.identity_contact"]()}
      >
        <EmployeeCreateRow label={t["hr.employee_form.avatar.label"]()}>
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

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.nip"]()}
          errorText={errors.nip?.message}
        >
          <Input
            {...register("nip")}
            placeholder={t["hr.employee_form.placeholders.nip"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.nik"]()}
          errorText={errors.nik?.message}
        >
          <Input
            {...register("nik")}
            inputMode={"numeric"}
            maxLength={16}
            placeholder={t["hr.employee_form.placeholders.nik"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.name"]()}
          errorText={errors.name?.message}
        >
          <Input {...register("name")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.phone"]()}
          errorText={errors.phone?.message}
        >
          <Input
            {...register("phone")}
            placeholder={t["hr.employee_form.placeholders.phone"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.email"]()}
          errorText={errors.email?.message}
        >
          <Input
            {...register("email")}
            type={"email"}
            placeholder={t["hr.employee_form.placeholders.email"]()}
            w={"full"}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection
        title={t["hr.employee_form.sections.placement_status"]()}
      >
        <EmployeeCreateRow
          label={t["hr.employee_form.fields.employment_status"]()}
          errorText={errors.employmentStatus?.message}
        >
          <Controller
            name={"employmentStatus"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.employmentStatus`}
                options={employmentOptions}
                value={field.value}
                clearable={false}
                onValueChange={(val) => field.onChange(val ?? "probation")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.role"]()}
          errorText={errors.role?.message}
        >
          <Input {...register("role")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.department"]()}
          errorText={errors.department?.message}
        >
          <Input {...register("department")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.branch"]()}
          errorText={errors.branch?.message}
        >
          <Input {...register("branch")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.supervisor_name"]()}
        >
          <Input {...register("supervisorName")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.join_date"]()}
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
          label={t["hr.employee_form.fields.contract_end_date"]()}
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

  // Derived Values
  const ptkpOptions = getCreatePtkpOptions();
  const payrollScheduleOptions = getCreatePayrollScheduleOptions();

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection
        title={t["hr.employee_form.sections.tax_payroll_schedule"]()}
      >
        <EmployeeCreateRow label={t["hr.employee_form.fields.ptkp_code"]()}>
          <Controller
            name={"ptkpCode"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.ptkpCode`}
                options={ptkpOptions}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={t["hr.employee_form.fields.npwp"]()}>
          <Input {...register("npwp")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.payroll_schedule"]()}
        >
          <Controller
            name={"payrollSchedule"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.payrollSchedule`}
                options={payrollScheduleOptions}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection
        title={t["hr.employee_form.sections.bank_account"]()}
      >
        <EmployeeCreateRow label={t["hr.employee_form.fields.bank_name"]()}>
          <Input
            {...register("bankName")}
            placeholder={t["hr.employee_form.placeholders.bank_name"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.bank_account_number"]()}
        >
          <Input
            {...register("bankAccountNumber")}
            inputMode={"numeric"}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.bank_account_holder"]()}
        >
          <Input {...register("bankAccountHolder")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection title={t["hr.employee_form.sections.bpjs"]()}>
        <EmployeeCreateRow
          label={t["hr.employee_form.fields.bpjs_kesehatan"]()}
        >
          <Input {...register("bpjsKesehatan")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.bpjs_ketenagakerjaan"]()}
        >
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

  // Derived Values
  const relationOptions = getCreateRelationOptions();

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection
        title={t["hr.employee_form.sections.domicile_address"]()}
      >
        <EmployeeCreateRow label={t["hr.employee_form.fields.city"]()}>
          <Input {...register("city")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow label={t["hr.employee_form.fields.postal_code"]()}>
          <Input {...register("postalCode")} inputMode={"numeric"} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.domicile_address"]()}
          stacked={true}
        >
          <Textarea {...register("domicileAddress")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection
        title={t["hr.employee_form.sections.emergency_contact"]()}
      >
        <EmployeeCreateRow
          label={t["hr.employee_form.fields.emergency_contact_name"]()}
        >
          <Input {...register("emergencyContactName")} w={"full"} />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.emergency_contact_relation"]()}
        >
          <Controller
            name={"emergencyContactRelation"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.emergencyContactRelation`}
                options={relationOptions}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.emergency_contact_phone"]()}
        >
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

  // Derived Values
  const educationOptions = getCreateEducationOptions();

  return (
    <VStack gap={6} w={"full"}>
      <EmployeeCreateSection
        title={t["hr.employee_form.sections.last_education"]()}
      >
        <EmployeeCreateRow
          label={t["hr.employee_form.fields.last_education_level"]()}
        >
          <Controller
            name={"lastEducationLevel"}
            control={control}
            render={({ field }) => (
              <FocusSelectInput
                modalKey={`${modalKey}.lastEducationLevel`}
                options={educationOptions}
                value={field.value}
                onValueChange={(val) => field.onChange(val ?? "")}
              />
            )}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.graduation_year"]()}
        >
          <Input
            {...register("graduationYear")}
            inputMode={"numeric"}
            maxLength={4}
            placeholder={t["hr.employee_form.placeholders.graduation_year"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.last_education_institution"]()}
        >
          <Input
            {...register("lastEducationInstitution")}
            placeholder={t["hr.employee_form.placeholders.institution"]()}
            w={"full"}
          />
        </EmployeeCreateRow>

        <Separator borderColor={"bg.canvas"} />

        <EmployeeCreateRow
          label={t["hr.employee_form.fields.last_education_major"]()}
        >
          <Input
            {...register("lastEducationMajor")}
            placeholder={t["hr.employee_form.placeholders.major"]()}
            w={"full"}
          />
        </EmployeeCreateRow>
      </EmployeeCreateSection>

      <EmployeeCreateSection
        title={t["hr.employee_form.sections.additional_notes"]()}
      >
        <EmployeeCreateRow
          label={t["hr.employee_form.fields.notes"]()}
          stacked={true}
        >
          <Textarea {...register("notes")} w={"full"} />
        </EmployeeCreateRow>
      </EmployeeCreateSection>
    </VStack>
  );
};
