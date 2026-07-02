"use client";

import type { DocumentFolder } from "@/types/contract/documents";
import { FolderIcon } from "@/features/documents/components/folder-icon";

interface DocumentFolderGridProps {
  folders: DocumentFolder[];
  selectedId: string | null;
  onSelect: (folder: DocumentFolder) => void;
}

export function DocumentFolderGrid({
  folders,
  selectedId,
  onSelect,
}: DocumentFolderGridProps) {
  if (folders.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted">
        No documents yet. Create a folder to get started.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {folders.map((folder) => {
        const active = selectedId === folder.id;
        return (
          <button
            key={folder.id}
            type="button"
            onClick={() => onSelect(folder)}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors ${
              active
                ? "border-brand bg-brand-light"
                : "border-border bg-surface hover:border-brand hover:bg-surface-muted"
            }`}
          >
            <FolderIcon />
            <span className="line-clamp-2 text-sm font-medium text-foreground">
              {folder.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
