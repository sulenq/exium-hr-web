// src/shared/utils/file/download.utils.ts

export function parseFilenameFromContentDisposition(
  headerValue: string | null | undefined,
  fallbackName: string,
): string {
  if (!headerValue) return fallbackName;
  const utf8Match = headerValue.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim());
    } catch {
      return utf8Match[1].trim();
    }
  }
  const plainMatch = headerValue.match(/filename="?([^";]+)"?/i);
  return plainMatch?.[1]?.trim() || fallbackName;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function triggerTextDownload(
  content: string,
  filename: string,
  mimeType = "text/csv;charset=utf-8;",
): void {
  triggerBlobDownload(new Blob([content], { type: mimeType }), filename);
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function exportRowsToCsv(
  headers: readonly string[],
  rows: readonly (readonly unknown[])[],
  filename: string,
): void {
  const lines = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((row) => row.map(escapeCsvCell).join(",")),
  ];
  // Prepend BOM so Microsoft Excel detects UTF-8 properly
  triggerTextDownload(`\uFEFF${lines.join("\r\n")}`, filename);
}

