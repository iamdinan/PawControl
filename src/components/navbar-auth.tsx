import Link from "next/link";
import { headers } from "next/headers";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";

/**
 * Server Component that reads the current Better Auth session and renders
 * the user's name + Sign Out button, or Sign In / Sign Up links.
 */
export async function NavbarAuth() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden text-sm font-medium text-muted-foreground sm:inline">
          {session.user.name}
        </span>
        <SignOutButton />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href="/sign-in" />}
      >
        Sign In
      </Button>
      <Button
        variant="outline"
        size="sm"
        nativeButton={false}
        render={<Link href="/sign-up" />}
      >
        Sign Up
      </Button>
    </div>
  );
}
