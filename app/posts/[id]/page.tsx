import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PetDetailView } from "@/components/pet-detail-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getPetById, mockPets } from "@/data/mock-pets";

export function generateStaticParams() {
  return mockPets.map((pet) => ({ id: pet.id }));
}

export default function PetDetailPage({
  params,
}: PageProps<"/posts/[id]">) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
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
            Loading pet details...
          </Card>
        }
      >
        <PetDetailContent params={params} />
      </Suspense>
    </main>
  );
}

async function PetDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const initialPet = getPetById(id);

  return <PetDetailView id={id} initialPet={initialPet} />;
}
