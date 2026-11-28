import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { NewPetForm } from "@/components/new-pet-form";
import { Button } from "@/components/ui/button";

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

      <NewPetForm />
    </main>
  );
}
