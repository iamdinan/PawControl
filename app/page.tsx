import { PetListWithFilters } from "@/components/pet-list-with-filters";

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

      <PetListWithFilters />
    </main>
  );
}
