"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-4 py-8">
      <Alert variant="error">{error.message || "Something went wrong"}</Alert>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
