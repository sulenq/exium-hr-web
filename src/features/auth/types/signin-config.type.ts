// src/features/auth/types/signin-config.type.ts

import type { ApiResponse } from "@/shared/types/common-response.type";

export type SigninConfig = {
  sso: boolean;
};

export type SigninConfigResponse = ApiResponse<SigninConfig>;

