// src/shared/types/file-upload.type.ts

export type UploadedFileMeta = {
  fileId: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  uploadedAt: string;
};

export type UploadFileOptions = {
  folder?: string;
  maxSizeBytes?: number;
  allowedMimeTypes?: string[];
  signal?: AbortSignal;
};

