import { DocumentsPageClient } from "@/features/documents/components/documents-page-client";
import { getSession } from "@/features/auth/services/get-session";
import { requirePageAccess } from "@/lib/require-page-access";

export default async function DocumentsPage() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard/documents");
  return <DocumentsPageClient />;
}
