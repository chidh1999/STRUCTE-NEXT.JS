"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Spinner } from "@/components/ui/spinner";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { CreateDocumentDialog } from "@/features/documents/components/create-document-dialog";
import { DocumentFilesPanel } from "@/features/documents/components/document-files-panel";
import { DocumentFolderGrid } from "@/features/documents/components/document-folder-grid";
import { useDeleteDocument } from "@/features/documents/hooks/use-document-mutations";
import { useDocuments } from "@/features/documents/hooks/use-documents";
import { ApiError } from "@/lib/api-error";
import type { DocumentFolder } from "@/types/contract/documents";

const DOMAIN = "documents";

export function DocumentsPageClient() {
  const { canCreate, canDelete, canRead } = usePermissions();
  const docsCrud = {
    read: canRead(DOMAIN),
    create: canCreate(DOMAIN),
    delete: canDelete(DOMAIN),
  };

  const { data, isLoading, isError, error, refetch, isFetching } = useDocuments();
  const deleteDocument = useDeleteDocument();

  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<DocumentFolder | null>(null);

  function handleDeleteFolder(folder: DocumentFolder) {
    if (!window.confirm(`Delete "${folder.name}" and all its files?`)) return;
    deleteDocument.mutate(folder.id, {
      onSuccess: () => {
        if (selected?.id === folder.id) setSelected(null);
      },
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents"
        description="Your folders and imported files. Only your documents are shown here."
        action={
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => refetch()}
              loading={isFetching}
            >
              {isFetching ? "Refreshing..." : "Refresh"}
            </Button>
            {docsCrud.create && !selected ? (
              <Button onClick={() => setCreateOpen(true)}>New folder</Button>
            ) : null}
          </div>
        }
      />

      {deleteDocument.isError ? (
        <Alert variant="error">
          {deleteDocument.error instanceof ApiError
            ? deleteDocument.error.message
            : "Failed to delete document"}
        </Alert>
      ) : null}

      <Card>
        {selected ? (
          <DocumentFilesPanel
            folder={selected}
            canRead={docsCrud.read}
            canCreate={docsCrud.create}
            canDelete={docsCrud.delete}
            onBack={() => setSelected(null)}
            onDeleteFolder={
              docsCrud.delete ? () => handleDeleteFolder(selected) : undefined
            }
            deletingFolder={
              deleteDocument.isPending &&
              deleteDocument.variables === selected.id
            }
          />
        ) : (
          <>
            <CardTitle>My documents</CardTitle>
            {isLoading ? (
              <div className="flex justify-center py-10">
                <Spinner />
              </div>
            ) : isError ? (
              <Alert variant="error">
                {error instanceof ApiError
                  ? error.message
                  : "Failed to load documents"}
              </Alert>
            ) : (
              <>
                <DocumentFolderGrid
                  folders={data ?? []}
                  selectedId={null}
                  onSelect={setSelected}
                />
              </>
            )}
          </>
        )}
      </Card>

      {docsCrud.create ? (
        <CreateDocumentDialog
          open={createOpen}
          onClose={() => setCreateOpen(false)}
        />
      ) : null}
    </div>
  );
}
