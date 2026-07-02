"use client";

import { useEffect, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateDocument } from "@/features/documents/hooks/use-document-mutations";
import { ApiError } from "@/lib/api-error";

interface CreateDocumentDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateDocumentDialog({ open, onClose }: CreateDocumentDialogProps) {
  const createDocument = useCreateDocument();
  const [name, setName] = useState("");

  useEffect(() => {
    if (open) setName("");
  }, [open]);

  if (!open) return null;

  const errorMessage =
    createDocument.error instanceof ApiError
      ? createDocument.error.message
      : createDocument.error
        ? "Failed to create document"
        : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    await createDocument.mutateAsync({ name: trimmed });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-document-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-lg"
      >
        <h2 id="create-document-title" className="text-lg font-semibold text-foreground">
          New document
        </h2>
        <p className="mt-1 text-sm text-muted">Create a folder to store your files.</p>

        <div className="mt-4">
          <Input
            label="Name"
            name="documentName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Project files"
            autoFocus
          />
        </div>

        {errorMessage ? (
          <div className="mt-4">
            <Alert variant="error">{errorMessage}</Alert>
          </div>
        ) : null}

        <div className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={createDocument.isPending}>
            Create
          </Button>
        </div>
      </form>
    </div>
  );
}
