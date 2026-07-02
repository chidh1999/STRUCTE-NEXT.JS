/**
 * Sync: backend/src/documents/schemas/*.ts (toJSON shape)
 */
export interface DocumentFolder {
  id: string;
  userId: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DocumentFile {
  id: string;
  documentId: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDocumentInput {
  name: string;
}

export interface UpdateDocumentInput {
  name: string;
}
