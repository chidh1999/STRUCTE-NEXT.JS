"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { documentsApi } from "@/features/documents/api";
import type { CreateDocumentInput } from "@/types/contract/documents";

export function useCreateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateDocumentInput) => documentsApi.create(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => documentsApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useUploadDocumentFile(documentId: string | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => documentsApi.uploadFile(documentId!, file),
    onSuccess: () => {
      if (documentId) {
        queryClient.invalidateQueries({
          queryKey: ["documents", documentId, "files"],
        });
      }
    },
  });
}

export function useDeleteDocumentFile(documentId: string | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (fileId: string) => documentsApi.deleteFile(documentId!, fileId),
    onSuccess: () => {
      if (documentId) {
        queryClient.invalidateQueries({
          queryKey: ["documents", documentId, "files"],
        });
      }
    },
  });
}
