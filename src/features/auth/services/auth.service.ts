// src/features/auth/services/auth.service.ts

import { useMapLayerStore } from "@/design-system/components/map/stores/map.layer.store";
import {
  getAuthMeApi,
  getSigninConfigApi,
  getSsoInternalUrlApi,
  getTotpSetupApi,
  postLoginApi,
  postLoginTotpVerifyApi,
  postLogoutApi,
  postResetPasswordConfirmApi,
  postResetPasswordRequestApi,
  postResetPasswordVerifyOtpApi,
  postResetPasswordVerifyTotpApi,
  postSsoInternalCallbackApi,
  postSsoInternalLogoutUrlApi,
  postTotpSetupConfirmApi,
} from "@/features/auth/api/auth.api";
import type {
  AuthLoginData,
  SigninPayload,
  TotpSetupConfirmPayload,
  TotpSetupData,
  TotpVerifyPayload,
} from "@/features/auth/types/auth.service.type";
import type {
  ResetPasswordConfirmData,
  ResetPasswordConfirmPayload,
  ResetPasswordRequestData,
  ResetPasswordRequestPayload,
  ResetPasswordVerifyOtpData,
  ResetPasswordVerifyOtpPayload,
  ResetPasswordVerifyTotpData,
  ResetPasswordVerifyTotpPayload,
} from "@/features/auth/types/reset-password.type";

import type { SigninConfig } from "@/features/auth/types/signin-config.type";
import { ApiError } from "@/shared/libs/api-client/api-error";

import type {
  InternalUser,
  MitraUser,
  User,
} from "@/shared/types/common-response.type";
import {
  removeStorage,
  setStorage,
} from "@/shared/utils/client/client.storage";
import { getUserSession } from "@/shared/utils/user/user-session.utils";
import {
  isDevModeEnabled,
  isDummyDataEnabled,
} from "@/shared/utils/env/env.utils";

function normalizeLoginIdentifier(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.includes("@") ? trimmed.toLowerCase() : trimmed.toUpperCase();
}

function createDummyLoginUser(
  identifier: string,
  role: "internal" | "mitra",
  id = role === "internal" ? "2" : "1",
): User {
  const normalized = normalizeLoginIdentifier(identifier);
  const email = normalized.includes("@")
    ? normalized
    : `${normalized.toLowerCase()}@exium.id`;
  const now = new Date().toISOString();
  const mockToken = `mock-token-${Date.now()}`;
  localStorage.setItem("auth_token", mockToken);

  if (role === "internal") {
    const dummyInternalUser: InternalUser = {
      id,
      email,
      name: "Demo User",
      role: "internal",
      createdAt: now,
      updatedAt: now,
      department: "Core Architecture",
      internalRoles: ["administrator"],
    };
    setStorage("user", JSON.stringify(dummyInternalUser));
    return dummyInternalUser;
  }

  const dummyMitraUser: MitraUser = {
    id,
    email,
    name: "Demo User",
    role: "mitra",
    companyName: "Acme Design Corp",
    tier: "premium",
    createdAt: now,
    updatedAt: now,
  };
  setStorage("user", JSON.stringify(dummyMitraUser));
  return dummyMitraUser;
}

export const authService = {
  getSigninConfig: async (signal?: AbortSignal): Promise<SigninConfig> => {
    if (isDummyDataEnabled()) {
      return { sso: false };
    }

    const response = await getSigninConfigApi(signal);
    if (typeof response?.data?.sso !== "boolean") {
      throw new ApiError("Respon konfigurasi sign-in tidak valid", 500);
    }
    return response.data;
  },

  login: async (
    payload: SigninPayload,
    signal?: AbortSignal,
  ): Promise<User> => {
    localStorage.removeItem("auth_token");
    removeStorage("user");

    if (isDummyDataEnabled()) {
      return createDummyLoginUser(payload.identifier, payload.role ?? "mitra");
    }

    try {
      const response = await postLoginApi(payload, signal);

      if ("accessToken" in response.data && response.data.accessToken) {
        localStorage.setItem("auth_token", response.data.accessToken);
      }
      if ("user" in response.data && response.data.user) {
        setStorage("user", JSON.stringify(response.data.user));
        return response.data.user;
      }

      throw new ApiError("Respon login tidak valid", 400);
    } catch (error) {
      // Demo bypass explicitly requested while dev mode is enabled
      if (!isDevModeEnabled()) {
        throw error;
      }
      return createDummyLoginUser(payload.identifier, payload.role ?? "mitra");
    }
  },

  loginInternalStep1: async (
    payload: SigninPayload,
    signal?: AbortSignal,
  ): Promise<AuthLoginData<User>> => {
    localStorage.removeItem("auth_token");
    removeStorage("user");

    if (isDummyDataEnabled()) {
      const identifier = normalizeLoginIdentifier(payload.identifier);

      if (identifier === "internal@demo.com") {
        const dummyInternalUser = createDummyLoginUser(
          identifier,
          "internal",
          "3",
        );
        return {
          tokenType: "Bearer",
          accessToken: localStorage.getItem("auth_token") ?? "",
          user: dummyInternalUser,
        };
      }

      if (identifier === "admin@exium.design") {
        return {
          requiresTotpSetup: true,
          mfaToken: `mock-mfa-token-${Date.now()}`,
          mfaTokenExpiresIn: 300,
        };
      }

      return {
        mfaRequired: true,
        mfaToken: `mock-mfa-token-${Date.now()}`,
        mfaTokenExpiresIn: 300,
      };
    }

    const response = await postLoginApi(payload, signal);

    if ("accessToken" in response.data && response.data.accessToken) {
      localStorage.setItem("auth_token", response.data.accessToken);
      if (response.data.user) {
        setStorage("user", JSON.stringify(response.data.user));
      }
    }

    return response.data;
  },

  verifyTotp: async (
    payload: TotpVerifyPayload,
    signal?: AbortSignal,
  ): Promise<User> => {
    if (isDummyDataEnabled()) {
      return createDummyLoginUser("internal@demo.com", "internal", "1");
    }

    const response = await postLoginTotpVerifyApi(payload, signal);

    if (response.data.accessToken) {
      localStorage.setItem("auth_token", response.data.accessToken);
    }
    if (response.data.user) {
      setStorage("user", JSON.stringify(response.data.user));
    }

    return response.data.user;
  },

  getTotpSetup: async (
    mfaToken: string,
    signal?: AbortSignal,
  ): Promise<TotpSetupData> => {
    if (isDummyDataEnabled()) {
      return {
        qrCodeDataUrl:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-size='14'>Mock QR Code</text></svg>",
        manualEntryKey: "JBSWY3DPEHPK3PXP",
        issuer: "Karya by Exium ",
        accountName: "admin@exium.design",
      };
    }

    const response = await getTotpSetupApi(mfaToken, signal);
    return response.data;
  },

  confirmTotpSetup: async (
    mfaToken: string,
    payload: TotpSetupConfirmPayload,
    signal?: AbortSignal,
  ): Promise<User> => {
    if (isDummyDataEnabled()) {
      return createDummyLoginUser("admin@exium.design", "internal", "1");
    }

    const response = await postTotpSetupConfirmApi(mfaToken, payload, signal);

    if (response.data.accessToken) {
      localStorage.setItem("auth_token", response.data.accessToken);
    }
    if (response.data.user) {
      setStorage("user", JSON.stringify(response.data.user));
    }

    return response.data.user;
  },

  getSsoLoginUrl: async (signal?: AbortSignal): Promise<string> => {
    localStorage.removeItem("auth_token");
    removeStorage("user");
    sessionStorage.removeItem("keycloakIdToken");

    const state = crypto.randomUUID();
    const callbackUrl = `${window.location.origin}/auth/callback/keycloak`;

    sessionStorage.setItem("sso_state", state);
    sessionStorage.setItem("sso_redirect_uri", callbackUrl);

    if (isDummyDataEnabled()) {
      return `${callbackUrl}?code=mock-sso-code&state=${encodeURIComponent(state)}`;
    }

    const response = await getSsoInternalUrlApi(
      {
        redirectUri: callbackUrl,
        state,
      },
      signal,
    );

    return response.data.loginUrl;
  },

  handleSsoCallback: async (
    code: string,
    state: string,
    signal?: AbortSignal,
  ): Promise<User> => {
    const stateFromStorage = sessionStorage.getItem("sso_state");
    const storedRedirectUri = sessionStorage.getItem("sso_redirect_uri");
    const callbackUrl =
      storedRedirectUri || `${window.location.origin}/auth/callback/keycloak`;

    // Clear state after usage
    sessionStorage.removeItem("sso_state");
    sessionStorage.removeItem("sso_redirect_uri");

    if (isDummyDataEnabled()) {
      return createDummyLoginUser("internal@demo.com", "internal", "1");
    }

    if (!code || !state || !stateFromStorage || state !== stateFromStorage) {
      throw new Error(
        "State mismatch atau kode otorisasi tidak valid! Kemungkinan serangan CSRF.",
      );
    }

    const response = await postSsoInternalCallbackApi(
      {
        code,
        redirectUri: callbackUrl,
      },
      signal,
    );

    if (response.data.accessToken) {
      localStorage.setItem("auth_token", response.data.accessToken);
    }
    if (response.data.keycloakIdToken) {
      sessionStorage.setItem("keycloakIdToken", response.data.keycloakIdToken);
    }
    if (response.data.user) {
      setStorage("user", JSON.stringify(response.data.user));
    }

    return response.data.user;
  },

  verifyMe: async (signal?: AbortSignal): Promise<User | null> => {
    const token = localStorage.getItem("auth_token");
    if (!token) return null;

    if (isDummyDataEnabled()) {
      return getUserSession();
    }

    try {
      const response = await getAuthMeApi(signal);
      if (response.data) {
        setStorage("user", JSON.stringify(response.data));
        return response.data;
      }
      return getUserSession();
    } catch (error) {
      if (error instanceof ApiError) {
        // Only clear auth on 401 Unauthorized or 403 Forbidden (account banned/disabled)
        if (error.statusCode === 401 || error.statusCode === 403) {
          localStorage.removeItem("auth_token");
          removeStorage("user");
          sessionStorage.removeItem("keycloakIdToken");
          return null;
        }

        // For server errors (500, 502, 503, 504) or other non-auth errors, keep user session
        return getUserSession();
      }

      // For network errors / offline / aborted requests, do not clear token, fallback to cached user session
      return getUserSession();
    }
  },

  logout: async (
    signal?: AbortSignal,
  ): Promise<{ logoutUrl?: string | null; role?: string }> => {
    const currentUser = getUserSession();
    const role =
      currentUser?.role ??
      (typeof window !== "undefined" &&
      (window.location.pathname.startsWith("/internal") ||
        window.location.pathname.startsWith("/admin"))
        ? "internal"
        : "mitra");
    const idToken = sessionStorage.getItem("keycloakIdToken");
    let keycloakLogoutUrl: string | null = null;

    try {
      if (!isDummyDataEnabled()) {
        if (role === "internal" && idToken) {
          const postLogoutUri = `${window.location.origin}/admin`;
          const response = await postSsoInternalLogoutUrlApi(
            {
              idToken,
              postLogoutRedirectUri: postLogoutUri,
            },
            signal,
          );
          if (response.data?.logoutUrl) {
            keycloakLogoutUrl = response.data.logoutUrl;
          }
        } else {
          await postLogoutApi(signal);
        }
      }
    } catch {
      // Ignore network / offline error during logout
    } finally {
      localStorage.removeItem("auth_token");
      removeStorage("user");
      sessionStorage.removeItem("keycloakIdToken");
      sessionStorage.removeItem("sso_state");
      sessionStorage.removeItem("sso_redirect_uri");
      useMapLayerStore.getState().resetLayers();
    }

    return { logoutUrl: keycloakLogoutUrl, role };
  },

  getCurrentUser: (): User | null => {
    return getUserSession();
  },

  getToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  },

  requestResetPassword: async (
    payload: ResetPasswordRequestPayload,
    signal?: AbortSignal,
  ): Promise<ResetPasswordRequestData> => {
    if (isDummyDataEnabled()) {
      return {
        message:
          "Kode verifikasi reset kata sandi telah dikirimkan ke email Anda.",
        email: payload.email,
        expiresIn: 300,
        resetToken: "123456",
      };
    }

    const response = await postResetPasswordRequestApi(payload, signal);
    return response.data;
  },

  verifyResetPasswordOtp: async (
    payload: ResetPasswordVerifyOtpPayload,
    signal?: AbortSignal,
  ): Promise<ResetPasswordVerifyOtpData> => {
    if (isDummyDataEnabled()) {
      return {
        success: true,
        message: "Kode OTP berhasil diverifikasi.",
        email: payload.email,
        resetToken: payload.resetToken,
      };
    }

    const response = await postResetPasswordVerifyOtpApi(payload, signal);
    return response.data;
  },

  verifyResetPasswordTotp: async (
    payload: ResetPasswordVerifyTotpPayload,
    signal?: AbortSignal,
  ): Promise<ResetPasswordVerifyTotpData> => {
    if (isDummyDataEnabled()) {
      return {
        success: true,
        message: "Kode Google Authenticator berhasil diverifikasi.",
        email: payload.email,
        resetToken: payload.totpCode,
      };
    }

    const response = await postResetPasswordVerifyTotpApi(payload, signal);
    return response.data;
  },

  confirmResetPassword: async (
    payload: ResetPasswordConfirmPayload,
    signal?: AbortSignal,
  ): Promise<ResetPasswordConfirmData> => {
    if (isDummyDataEnabled()) {
      return {
        success: true,
        message:
          "Kata sandi akun Anda berhasil diperbarui. Silakan masuk menggunakan kata sandi baru.",
      };
    }

    const response = await postResetPasswordConfirmApi(payload, signal);
    return response.data;
  },
};
