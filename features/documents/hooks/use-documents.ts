"use client";

import { useQuery } from "@tanstack/react-query";
import { documentsApi } from "@/features/documents/api";

export function useDocuments() {
  return useQuery({
    queryKey: ["documents"],
    queryFn: () => documentsApi.getList(),
  });
}

export function useDocumentFiles(documentId: string | null) {
  return useQuery({
    queryKey: ["documents", documentId, "files"],
    queryFn: () => documentsApi.getFiles(documentId!),
    enabled: Boolean(documentId),
  });
}
