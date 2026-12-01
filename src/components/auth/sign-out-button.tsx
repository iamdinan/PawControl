"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

/**
 * Client button that signs the user out via Better Auth and refreshes server state.
 */
export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = React.useState(false);

  async function handleSignOut() {
    setIsPending(true);
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={handleSignOut}
    >
      <LogOut className="size-4" />
      <span className="hidden sm:inline">
        {isPending ? "Signing out..." : "Sign Out"}
      </span>
    </Button>
  );
}
