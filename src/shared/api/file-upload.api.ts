// src/shared/api/file-upload.api.ts

import { apiClient } from "@/shared/libs/api-client/api-client";
import type { ApiResponse } from "@/shared/types/common-response.type";
import type {
  UploadedFileMeta,
  UploadFileOptions,
} from "@/shared/types/file-upload.type";
import {
  generateTempId,
  unwrapApiData,
} from "@/shared/utils/api/api-response.utils";
import { isDummyDataEnabled } from "@/shared/utils/env/env.utils";

export const FILE_UPLOAD_BASE_PATH = "/api/v1/shared/files";

export const uploadSharedFileApi = async (
  file: File,
  options?: UploadFileOptions,
): Promise<UploadedFileMeta> => {
  if (isDummyDataEnabled()) {
    return {
      fileId: generateTempId("file"),
      fileName: file.name,
      mimeType: file.type || "application/octet-stream",
      sizeBytes: file.size,
      url:
        typeof URL !== "undefined" && typeof URL.createObjectURL === "function"
          ? URL.createObjectURL(file)
          : `#dummy-file-${file.name}`,
      uploadedAt: new Date().toISOString(),
    };
  }

  const formData = new FormData();
  formData.append("file", file);
  if (options?.folder) {
    formData.append("folder", options.folder);
  }

  const response = await apiClient.post<ApiResponse<UploadedFileMeta>>(
    `${FILE_UPLOAD_BASE_PATH}/upload`,
    formData,
    { signal: options?.signal },
  );

  return unwrapApiData(response);
};

export const getSharedFileDownloadUrlApi = (fileId: string): string => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
  return `${baseUrl}${FILE_UPLOAD_BASE_PATH}/${encodeURIComponent(fileId)}/download`;
};

