import { PetCard } from "@/components/pet-card";
import { mockPets } from "@/data/mock-pets";

export default function HomePage() {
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

      <section
        aria-label="Pet listings"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {mockPets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </section>
    </main>
  );
}
