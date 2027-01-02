// src/features/auth/components/ui/signin.form.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Field } from "@/design-system/components/input/field/field";
import { Fieldset } from "@/design-system/components/input/fieldset/fieldset";
import { Input } from "@/design-system/components/input/input/input";
import { PasswordInput } from "@/design-system/components/input/password-input/password-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { ResetPasswordTrigger } from "@/features/auth/components/ui/reset-password-modal";
import { UserSessionActions } from "@/features/auth/components/ui/user-session-actions";
import { UserSessionCard } from "@/features/auth/components/ui/user-session-card";
import { useAuthSession } from "@/features/auth/hooks/use-auth-session";
import { useSigninConfigQuery } from "@/features/auth/hooks/use-signin-config.query";
import { useSigninMutation } from "@/features/auth/hooks/use-signin.mutation";
import { useSsoSigninMutation } from "@/features/auth/hooks/use-sso-signin.mutation";
import {
  createSigninSchema,
  zodResolver,
} from "@/features/auth/schemas/signin.schema";
import type { SigninFormValues } from "@/features/auth/types/signin.type";
import { isDevModeEnabled } from "@/shared/utils/env/env.utils";
import {
  ArrowRightIcon,
  CodeIcon,
  KeyIcon,
  LockIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { useForm } from "react-hook-form";

export const SigninForm = (props: StackProps) => {
  // Hooks
  const { user, isAuthenticated } = useAuthSession();
  const signinConfigQuery = useSigninConfigQuery();
  const signinMutation = useSigninMutation();
  const ssoSigninMutation = useSsoSigninMutation();

  // Derived Values
  const isDevMode = isDevModeEnabled();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormValues>({
    resolver: zodResolver(createSigninSchema),
    defaultValues: {
      identifier: isDevMode ? "demo@exium.id" : "",
      password: isDevMode ? "demo-password" : "",
    },
  });

  const isSsoEnabled = signinConfigQuery.data?.sso === true;

  // Handlers
  const handleLogin = (values: SigninFormValues) => {
    signinMutation.mutate({
      identifier: values.identifier,
      password: values.password,
      role: "internal",
    });
  };

  const handleSsoClick = () => {
    ssoSigninMutation.mutate();
  };

  if (isAuthenticated && user) {
    return (
      <VStack flex={1} justify={"space-between"} gap={6} w={"full"} {...props}>
        <UserSessionCard user={user} portalType={user.role} />
        <UserSessionActions user={user} />
      </VStack>
    );
  }

  return (
    <VStack
      as={"form"}
      onSubmit={handleSubmit(handleLogin)}
      gap={6}
      w={"full"}
      {...props}
    >
      <VStack align={"center"} gap={2} w={"full"} mt={2}>
        <P fontSize={"2xl"} fontWeight={"semibold"} textAlign={"center"}>
          {"Welcome back 👋🏻"}
        </P>

        <P color={"fg.muted"} textAlign={"center"} fontSize={"sm"}>
          {isSsoEnabled
            ? "Sign in with your organizational SSO, email, or NIP."
            : "Sign in with your email or NIP and password."}
        </P>
      </VStack>

      {/* SSO Login Action */}
      {isSsoEnabled && (
        <>
          <VStack w={"full"} gap={3}>
            <Button
              primary={true}
              type={"button"}
              w={"full"}
              size={"lg"}
              loading={ssoSigninMutation.isPending}
              onClick={handleSsoClick}
            >
              <AppIcon icon={KeyIcon} />
              {"Continue with Single Sign-On (SSO)"}
            </Button>
          </VStack>

          <HStack w={"full"} align={"center"} my={1}>
            <Separator flex={1} />
            <P fontSize={"xs"} color={"fg.subtle"} px={2}>
              {"or sign in with email or NIP"}
            </P>

            <Separator flex={1} />
          </HStack>
        </>
      )}

      {/* Email / NIP & Password Form */}
      <VStack w={"full"} gap={4}>
        <Fieldset w={"full"}>
          <VStack w={"full"} gap={3}>
            <Field
              label={"Email atau NIP"}
              invalid={Boolean(errors.identifier)}
              errorText={errors.identifier?.message}
              w={"full"}
            >
              <Input
                autoComplete={"username"}
                startElement={<AppIcon icon={UserIcon} color={"fg.subtle"} />}
                placeholder={"name@company.com / EXM-2026-0401"}
                {...register("identifier")}
              />
            </Field>

            <Field
              label={"Password"}
              invalid={Boolean(errors.password)}
              errorText={errors.password?.message}
              w={"full"}
            >
              <PasswordInput
                startElement={<AppIcon icon={LockIcon} color={"fg.subtle"} />}
                placeholder={"••••••••"}
                {...register("password")}
              />
            </Field>

            <HStack justify={"end"} w={"full"}>
              <ResetPasswordTrigger>
                <Button
                  variant={"ghost"}
                  size={"xs"}
                  type={"button"}
                  color={"blue.fg"}
                  px={1}
                  h={"auto"}
                >
                  {"Forgot password?"}
                </Button>
              </ResetPasswordTrigger>
            </HStack>
          </VStack>
        </Fieldset>

        <Button
          primary={true}
          type={"submit"}
          w={"full"}
          size={"lg"}
          loading={signinMutation.isPending}
        >
          {"Sign In"}
          <AppIcon icon={ArrowRightIcon} />
        </Button>
      </VStack>

      {isDevMode && (
        <HStack w={"full"} align={"center"} justify={"center"} gap={2} pt={2}>
          <Badge size={"xs"} variant={"surface"} colorPalette={"orange"}>
            <AppIcon icon={CodeIcon} size={"xs"} />
            <P fontSize={"2xs"}>{"DEV MODE ACTIVE"}</P>
          </Badge>

          <P fontSize={"xs"} color={"fg.subtle"}>
            {"Any credentials will log in as test user"}
          </P>
        </HStack>
      )}
    </VStack>
  );
};

// Aliases for backward compatibility if needed
export const MitraSignin = SigninForm;
export const InternalSignin = SigninForm;
