import { api, request } from "@/lib/api-client";
import type {
  CreateDocumentInput,
  DocumentFile,
  DocumentFolder,
  UpdateDocumentInput,
} from "@/types/contract/documents";

export const documentsApi = {
  getList: () => api.get<DocumentFolder[]>("/documents"),
  getById: (id: string) => api.get<DocumentFolder>(`/documents/${id}`),
  create: (body: CreateDocumentInput) => api.post<DocumentFolder>("/documents", body),
  update: (id: string, body: UpdateDocumentInput) =>
    api.patch<DocumentFolder>(`/documents/${id}`, body),
  delete: (id: string) => api.delete<{ deleted: boolean; id: string }>(`/documents/${id}`),
  getFiles: (documentId: string) =>
    api.get<DocumentFile[]>(`/documents/${documentId}/files`),
  uploadFile: (documentId: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return request<DocumentFile>(`/documents/${documentId}/files`, {
      method: "POST",
      body: formData,
      rawBody: true,
    });
  },
  deleteFile: (documentId: string, fileId: string) =>
    api.delete<{ deleted: boolean; id: string }>(
      `/documents/${documentId}/files/${fileId}`,
    ),
};
