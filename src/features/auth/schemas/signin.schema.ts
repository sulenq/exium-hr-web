// src/features/auth/schemas/signin.schema.ts

import { t } from "@/shared/libs/i18n";
import type { FieldErrors } from "react-hook-form";
import { z } from "zod";

export const createSigninSchema = () =>
  z.object({
    identifier: z
      .string()
      .trim()
      .min(1, t["validation.required"]())
      .superRefine((val, ctx) => {
        if (val.includes("@")) {
          const emailCheck = z.email().safeParse(val);
          if (!emailCheck.success) {
            ctx.addIssue({
              code: "custom",
              message: t["validation.email_invalid"](),
            });
          }
          return;
        }

        if (/\s/.test(val)) {
          ctx.addIssue({
            code: "custom",
            message: "NIP tidak boleh mengandung spasi.",
          });
          return;
        }

        if (val.length < 3) {
          ctx.addIssue({
            code: "custom",
            message: "NIP minimal 3 karakter.",
          });
        }
      }),
    password: z
      .string()
      .min(1, t["validation.required"]())
      .min(6, t["validation.password_too_short"]({ min: 6 })),
  });

export const zodResolver = <T extends z.ZodTypeAny>(getSchema: () => T) => {
  return async (values: Record<string, unknown>) => {
    const schema = getSchema();
    const result = schema.safeParse(values);
    if (result.success) {
      return { values: result.data, errors: {} };
    }

    const errors: FieldErrors = {};
    result.error.issues.forEach((issue) => {
      const path = issue.path.join(".");
      if (!errors[path]) {
        errors[path] = {
          type: issue.code,
          message: issue.message,
        };
      }
    });

    return { values: {}, errors };
  };
};
