// src/features/auth/hooks/use-signin-config.query.ts

import { authService } from "@/features/auth/services/auth.service";
import type { SigninConfig } from "@/features/auth/types/signin-config.type";
import { queryKeys } from "@/shared/libs/tanstack-query/query.keys";
import { useQuery } from "@tanstack/react-query";

export const useSigninConfigQuery = () => {
  return useQuery<SigninConfig, Error>({
    queryKey: queryKeys.auth.signinConfig(),
    queryFn: ({ signal }) => authService.getSigninConfig(signal),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

