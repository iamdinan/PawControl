"use client";

import * as React from "react";
import { PetCard } from "@/components/pet-card";
import { usePets } from "@/components/pets-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PetSpecies, PetStatus } from "@/data/mock-pets";

type SpeciesFilter = "all" | PetSpecies;
type StatusFilter = "all" | PetStatus;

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

/**
 * Interactive pet grid with species and status filter buttons.
 */
export function PetListWithFilters() {
  const { pets } = usePets();
  const [speciesFilter, setSpeciesFilter] =
    React.useState<SpeciesFilter>("all");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");

  const filteredPets = React.useMemo(
    () =>
      pets.filter((pet) => {
        const matchesSpecies =
          speciesFilter === "all" || pet.species === speciesFilter;
        const matchesStatus =
          statusFilter === "all" || pet.status === statusFilter;
        return matchesSpecies && matchesStatus;
      }),
    [pets, speciesFilter, statusFilter]
  );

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
              onClick={() => setSpeciesFilter(option.value)}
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
              onClick={() => setStatusFilter(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {filteredPets.length === 0 ? (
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
          {filteredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </section>
      )}
    </div>
  );
}
