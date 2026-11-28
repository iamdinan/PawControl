"use client";

import Image from "next/image";
import { Calendar, CheckCircle2, MapPin, Phone, User } from "lucide-react";

import { PetStatusBadge } from "@/components/pet-status-badge";
import { usePets } from "@/components/pets-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PetPost } from "@/data/mock-pets";

interface PetDetailViewProps {
  id: string;
  initialPet?: PetPost;
}

/**
 * Interactive pet detail view supporting local "Mark as Found" status updates.
 */
export function PetDetailView({ id, initialPet }: PetDetailViewProps) {
  const { pets, markAsFound } = usePets();
  const pet = pets.find((item) => item.id === id) ?? initialPet;

  if (!pet) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Pet listing not found.
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="mb-8 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-4/3 w-full bg-muted md:aspect-auto md:min-h-80">
            <Image
              src={pet.imageUrl}
              alt={`${pet.name}, a ${pet.breed}`}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight">
                    {pet.name}
                  </h1>
                  <Badge variant="outline" className="capitalize">
                    {pet.species}
                  </Badge>
                </div>
                <PetStatusBadge status={pet.status} />
              </div>

              <div className="space-y-1 text-sm text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">Breed:</span>{" "}
                  {pet.breed}
                </p>
                <p>
                  <span className="font-medium text-foreground">Color:</span>{" "}
                  {pet.color}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-foreground/90">
                {pet.description}
              </p>

              <div className="space-y-2 border-t pt-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-foreground" />
                  <span>
                    <strong className="font-medium text-foreground">
                      Last seen:
                    </strong>{" "}
                    {pet.lastSeenLocation}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="size-4 shrink-0 text-foreground" />
                  <span>
                    <strong className="font-medium text-foreground">Date:</strong>{" "}
                    {pet.lastSeenDate}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg bg-muted/60 p-4 text-sm">
                <p className="mb-2 font-medium text-foreground">
                  Contact Information
                </p>
                <div className="space-y-1 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <User className="size-4 shrink-0" />
                    {pet.contactName}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="size-4 shrink-0" />
                    {pet.contactPhone}
                  </p>
                </div>
              </div>

              {pet.status === "missing" && (
                <Button
                  className="w-full"
                  onClick={() => markAsFound(pet.id)}
                >
                  <CheckCircle2 className="size-4" />
                  Mark as Found
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      <section aria-label="Community comments" className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Sightings &amp; Comments ({pet.comments.length})
        </h2>

        {pet.comments.length === 0 ? (
          <Card>
            <CardContent className="py-6 text-center text-sm text-muted-foreground">
              No sightings or comments yet. Check back soon for updates.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {pet.comments.map((comment) => (
              <Card key={comment.id} size="sm">
                <CardHeader>
                  <CardTitle>{comment.authorName}</CardTitle>
                  <CardDescription>
                    {new Date(comment.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/90">
                    {comment.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
