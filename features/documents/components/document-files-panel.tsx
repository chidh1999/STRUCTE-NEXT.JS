"use client";

import { useRef } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { FolderIcon } from "@/features/documents/components/folder-icon";
import {
  useDeleteDocumentFile,
  useUploadDocumentFile,
} from "@/features/documents/hooks/use-document-mutations";
import { useDocumentFiles } from "@/features/documents/hooks/use-documents";
import { getDocumentFileDownloadUrl } from "@/features/documents/download-url";
import { ApiError } from "@/lib/api-error";
import type { DocumentFolder } from "@/types/contract/documents";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface DocumentFilesPanelProps {
  folder: DocumentFolder;
  canRead: boolean;
  canCreate: boolean;
  canDelete: boolean;
  onBack: () => void;
  onDeleteFolder?: () => void;
  deletingFolder?: boolean;
}

export function DocumentFilesPanel({
  folder,
  canRead,
  canCreate,
  canDelete,
  onBack,
  onDeleteFolder,
  deletingFolder,
}: DocumentFilesPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: files, isLoading, isError, error } = useDocumentFiles(folder.id);
  const uploadFile = useUploadDocumentFile(folder.id);
  const deleteFile = useDeleteDocumentFile(folder.id);

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile.mutateAsync(file);
    e.target.value = "";
  }

  function handleDeleteFile(fileId: string, name: string) {
    if (!window.confirm(`Delete "${name}"?`)) return;
    deleteFile.mutate(fileId);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack}>
            ← Back
          </Button>
          <FolderIcon className="h-8 w-8" />
          <h2 className="text-lg font-semibold text-foreground">{folder.name}</h2>
        </div>
        <div className="flex gap-2">
          {canCreate ? (
            <>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button
                onClick={handleImportClick}
                loading={uploadFile.isPending}
              >
                Import file
              </Button>
            </>
          ) : null}
          {canDelete && onDeleteFolder ? (
            <Button
              variant="danger"
              onClick={onDeleteFolder}
              loading={deletingFolder}
            >
              Delete folder
            </Button>
          ) : null}
        </div>
      </div>

      {uploadFile.isError ? (
        <Alert variant="error">
          {uploadFile.error instanceof ApiError
            ? uploadFile.error.message
            : "Failed to upload file"}
        </Alert>
      ) : null}

      {deleteFile.isError ? (
        <Alert variant="error">
          {deleteFile.error instanceof ApiError
            ? deleteFile.error.message
            : "Failed to delete file"}
        </Alert>
      ) : null}

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      ) : isError ? (
        <Alert variant="error">
          {error instanceof ApiError ? error.message : "Failed to load files"}
        </Alert>
      ) : !files?.length ? (
        <p className="py-6 text-center text-sm text-muted">
          No files imported yet.
          {canCreate ? " Use Import file to add one." : ""}
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">
                  {file.originalName}
                </p>
                <p className="text-xs text-muted">{formatSize(file.size)}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                {canRead ? (
                  <a
                    href={getDocumentFileDownloadUrl(folder.id, file.id)}
                    className="ui-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-all hover:opacity-90"
                  >
                    Download
                  </a>
                ) : null}
                {canDelete ? (
                  <Button
                    variant="danger"
                    onClick={() => handleDeleteFile(file.id, file.originalName)}
                    loading={
                      deleteFile.isPending && deleteFile.variables === file.id
                    }
                  >
                    Delete
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
