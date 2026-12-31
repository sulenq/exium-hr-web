// src/shared/services/file-upload.service.ts

import {
  getSharedFileDownloadUrlApi,
  uploadSharedFileApi,
} from "@/shared/api/file-upload.api";
import type {
  UploadedFileMeta,
  UploadFileOptions,
} from "@/shared/types/file-upload.type";
import { formatFileSize } from "@/shared/utils/data/file";

export const DEFAULT_MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export const fileUploadService = {
  upload: async (
    file: File,
    options?: UploadFileOptions,
  ): Promise<UploadedFileMeta> => {
    const maxBytes = options?.maxSizeBytes ?? DEFAULT_MAX_UPLOAD_BYTES;
    if (file.size > maxBytes) {
      throw new Error(
        `Ukuran file melebihi batas maksimal ${formatFileSize(maxBytes)}.`,
      );
    }

    if (
      options?.allowedMimeTypes &&
      options.allowedMimeTypes.length > 0 &&
      !options.allowedMimeTypes.includes(file.type)
    ) {
      throw new Error("Format file tidak didukung.");
    }

    return uploadSharedFileApi(file, options);
  },

  getDownloadUrl: (fileId: string): string => {
    return getSharedFileDownloadUrlApi(fileId);
  },
};

