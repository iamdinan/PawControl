import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { NewPetForm } from "@/components/new-pet-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export default function NewPetPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <ArrowLeft className="size-4" />
          Back to all pets
        </Button>
      </div>

      <Suspense
        fallback={
          <Card className="p-6 text-sm text-muted-foreground">
            Loading form...
          </Card>
        }
      >
        <ProtectedNewPetForm />
      </Suspense>
    </main>
  );
}

async function ProtectedNewPetForm() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return <NewPetForm />;
}
