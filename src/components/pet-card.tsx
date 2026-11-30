import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, MessageCircle } from "lucide-react";

import { PetStatusBadge } from "@/components/pet-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Post } from "@/db/schema";

export type PetWithCommentCount = Post & {
  comments: { id: string }[];
};

interface PetCardProps {
  pet: PetWithCommentCount;
  eager?: boolean;
}

/**
 * Summary card for a missing or found pet on the home page grid.
 */
export function PetCard({ pet, eager = false }: PetCardProps) {
  const formattedDate = new Date(pet.lastSeenDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="flex flex-col justify-between">
      <div className="relative aspect-3/2 w-full overflow-hidden bg-muted">
        <Image
          src={pet.imageUrl}
          alt={
            pet.breed
              ? `${pet.petName}, a ${pet.breed}`
              : `${pet.petName}, a ${pet.species}`
          }
          fill
          loading={eager ? "eager" : undefined}
          className="object-cover"
        />
      </div>

      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle className="text-lg">{pet.petName}</CardTitle>
          <Badge variant="outline" className="capitalize">
            {pet.species}
          </Badge>
        </div>
        {pet.breed && <CardDescription>{pet.breed}</CardDescription>}
        <CardAction>
          <PetStatusBadge status={pet.status} />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2 text-muted-foreground">
        <p className="line-clamp-2 text-sm text-foreground/90">
          {pet.description}
        </p>
        <div className="mt-auto flex flex-col gap-1 pt-2 text-xs">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" />
            {pet.lastSeenLocation}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 shrink-0" />
            Last seen {formattedDate}
          </span>
        </div>
      </CardContent>

      <CardFooter className="justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MessageCircle className="size-3.5" />
          {pet.comments.length}{" "}
          {pet.comments.length === 1 ? "comment" : "comments"}
        </span>
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href={`/posts/${pet.id}`} />}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
