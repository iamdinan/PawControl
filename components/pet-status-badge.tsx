import { Badge } from "@/components/ui/badge";
import type { PetStatus } from "@/data/mock-pets";

interface PetStatusBadgeProps {
  status: PetStatus;
}

/**
 * Displays a consistent status badge for missing or found pets.
 */
export function PetStatusBadge({ status }: PetStatusBadgeProps) {
  if (status === "found") {
    return (
      <Badge
        variant="secondary"
        className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
      >
        Found
      </Badge>
    );
  }

  return <Badge variant="destructive">Missing</Badge>;
}
