import Link from "next/link";

import { PetCard, type PetWithCommentCount } from "@/components/pet-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Post } from "@/db/schema";

export type SpeciesFilter = "all" | Post["species"];
export type StatusFilter = "all" | Post["status"];

const SPECIES_OPTIONS: { value: SpeciesFilter; label: string }[] = [
  { value: "all", label: "All Pets" },
  { value: "dog", label: "Dogs" },
  { value: "cat", label: "Cats" },
];

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Statuses" },
  { value: "missing", label: "Missing" },
  { value: "found", label: "Found" },
];

function buildFilterHref(species: SpeciesFilter, status: StatusFilter): string {
  const params = new URLSearchParams();
  if (species !== "all") params.set("species", species);
  if (status !== "all") params.set("status", status);
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

interface PetListWithFiltersProps {
  pets: PetWithCommentCount[];
  speciesFilter: SpeciesFilter;
  statusFilter: StatusFilter;
}

/**
 * Server-rendered pet grid with URL searchParams filter links.
 */
export function PetListWithFilters({
  pets,
  speciesFilter,
  statusFilter,
}: PetListWithFiltersProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter by species"
          className="flex flex-wrap items-center gap-2"
        >
          {SPECIES_OPTIONS.map((option) => (
            <Button
              key={option.value}
              size="sm"
              variant={speciesFilter === option.value ? "default" : "outline"}
              nativeButton={false}
              render={
                <Link href={buildFilterHref(option.value, statusFilter)} />
              }
            >
              {option.label}
            </Button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Filter by status"
          className="flex flex-wrap items-center gap-2"
        >
          {STATUS_OPTIONS.map((option) => (
            <Button
              key={option.value}
              size="sm"
              variant={statusFilter === option.value ? "default" : "outline"}
              nativeButton={false}
              render={
                <Link href={buildFilterHref(speciesFilter, option.value)} />
              }
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {pets.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No pets match the selected filters.
          </CardContent>
        </Card>
      ) : (
        <section
          aria-label="Pet listings"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pets.map((pet, index) => (
            <PetCard key={pet.id} pet={pet} eager={index < 3} />
          ))}
        </section>
      )}
    </div>
  );
}
