"use client";

import * as React from "react";
import { mockPets, type PetPost, type PetSpecies } from "@/data/mock-pets";

export type NewPetInput = {
  name: string;
  species: PetSpecies;
  breed: string;
  color: string;
  lastSeenLocation: string;
  lastSeenDate: string;
  description: string;
  contactName: string;
  contactPhone: string;
};

interface PetsContextValue {
  pets: PetPost[];
  addPet: (input: NewPetInput) => PetPost;
  markAsFound: (id: string) => void;
}

const PetsContext = React.createContext<PetsContextValue | null>(null);

const DEFAULT_IMAGE_BY_SPECIES: Record<PetSpecies, string> = {
  dog: "/images/luna.svg",
  cat: "/images/mochi.svg",
};

function createPetId(name: string): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "pet"}-${Date.now().toString(36)}`;
}

/**
 * Provides client-side pet listings state for Milestone 1 before a database is connected.
 */
export function PetsProvider({ children }: { children: React.ReactNode }) {
  const [pets, setPets] = React.useState<PetPost[]>(mockPets);

  const addPet = React.useCallback((input: NewPetInput): PetPost => {
    const newPet: PetPost = {
      ...input,
      id: createPetId(input.name),
      status: "missing",
      imageUrl: DEFAULT_IMAGE_BY_SPECIES[input.species],
      createdAt: new Date().toISOString(),
      comments: [],
    };
    setPets((prev) => [newPet, ...prev]);
    return newPet;
  }, []);

  const markAsFound = React.useCallback((id: string) => {
    setPets((prev) =>
      prev.map((pet) => (pet.id === id ? { ...pet, status: "found" } : pet))
    );
  }, []);

  const value = React.useMemo(
    () => ({ pets, addPet, markAsFound }),
    [pets, addPet, markAsFound]
  );

  return <PetsContext.Provider value={value}>{children}</PetsContext.Provider>;
}

export function usePets(): PetsContextValue {
  const context = React.useContext(PetsContext);
  if (!context) {
    throw new Error("usePets must be used within a PetsProvider");
  }
  return context;
}
