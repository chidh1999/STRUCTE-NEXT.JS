import { getPublicApiUrl } from "@/lib/env";

/** Direct URL for browser-native download (navigation, not fetch/blob). */
export function getDocumentFileDownloadUrl(
  documentId: string,
  fileId: string,
): string {
  const base = getPublicApiUrl();
  return `${base}/documents/${documentId}/files/${fileId}/download`;
}
