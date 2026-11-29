import { Suspense } from "react";
import { and, desc, eq, type SQL } from "drizzle-orm";

import {
  PetListWithFilters,
  type SpeciesFilter,
  type StatusFilter,
} from "@/components/pet-list-with-filters";
import { Card } from "@/components/ui/card";
import { db } from "@/src/db";
import { posts } from "@/src/db/schema";

function parseSpeciesFilter(value: string | string[] | undefined): SpeciesFilter {
  return value === "dog" || value === "cat" ? value : "all";
}

function parseStatusFilter(value: string | string[] | undefined): StatusFilter {
  return value === "missing" || value === "found" ? value : "all";
}

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <section className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Missing &amp; Found Pets
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Browse recent neighborhood alerts for lost cats and dogs. Click any
          listing to view full details, contact info, and community sightings.
        </p>
      </section>

      <Suspense
        fallback={
          <Card className="p-6 text-sm text-muted-foreground">
            Loading pet listings...
          </Card>
        }
      >
        <PetListSection searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PetListSection({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const speciesFilter = parseSpeciesFilter(params.species);
  const statusFilter = parseStatusFilter(params.status);

  const conditions: SQL[] = [];
  if (speciesFilter !== "all") {
    conditions.push(eq(posts.species, speciesFilter));
  }
  if (statusFilter !== "all") {
    conditions.push(eq(posts.status, statusFilter));
  }

  const petListings = await db.query.posts.findMany({
    where: conditions.length > 0 ? and(...conditions) : undefined,
    orderBy: [desc(posts.createdAt)],
    with: {
      comments: {
        columns: { id: true },
      },
    },
  });

  return (
    <PetListWithFilters
      pets={petListings}
      speciesFilter={speciesFilter}
      statusFilter={statusFilter}
    />
  );
}
