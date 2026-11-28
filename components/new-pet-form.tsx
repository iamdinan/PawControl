"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { usePets } from "@/components/pets-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { PetSpecies } from "@/data/mock-pets";

/**
 * Client form for reporting a missing cat or dog (stored in client state for Milestone 1).
 */
export function NewPetForm() {
  const router = useRouter();
  const { addPet } = usePets();

  const [name, setName] = React.useState("");
  const [species, setSpecies] = React.useState<PetSpecies>("dog");
  const [breed, setBreed] = React.useState("");
  const [color, setColor] = React.useState("");
  const [lastSeenLocation, setLastSeenLocation] = React.useState("");
  const [lastSeenDate, setLastSeenDate] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [contactName, setContactName] = React.useState("");
  const [contactPhone, setContactPhone] = React.useState("");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const created = addPet({
      name: name.trim(),
      species,
      breed: breed.trim(),
      color: color.trim(),
      lastSeenLocation: lastSeenLocation.trim(),
      lastSeenDate,
      description: description.trim(),
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim(),
    });
    router.push(`/posts/${created.id}`);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Report a Missing Pet</CardTitle>
        <CardDescription>
          Share key details so neighbors can help spot and reunite your pet.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="pet-name">Pet Name</Label>
              <Input
                id="pet-name"
                required
                placeholder="e.g. Bella"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pet-species">Species</Label>
              <Select
                value={species}
                onValueChange={(value) => {
                  if (value === "dog" || value === "cat") {
                    setSpecies(value);
                  }
                }}
              >
                <SelectTrigger id="pet-species" className="w-full">
                  <SelectValue placeholder="Select species" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dog">Dog</SelectItem>
                  <SelectItem value="cat">Cat</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="pet-breed">Breed</Label>
              <Input
                id="pet-breed"
                required
                placeholder="e.g. Labrador Mix"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pet-color">Color / Markings</Label>
              <Input
                id="pet-color"
                required
                placeholder="e.g. Black with white paws"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="last-seen-location">Last Seen Location</Label>
              <Input
                id="last-seen-location"
                required
                placeholder="e.g. Elm Street Park"
                value={lastSeenLocation}
                onChange={(e) => setLastSeenLocation(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="last-seen-date">Last Seen Date</Label>
              <Input
                id="last-seen-date"
                type="date"
                required
                value={lastSeenDate}
                onChange={(e) => setLastSeenDate(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pet-description">Description</Label>
            <Textarea
              id="pet-description"
              required
              rows={4}
              placeholder="Collar color, temperament, microchip status, or anything helpful..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Contact Name</Label>
              <Input
                id="contact-name"
                required
                placeholder="Your name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-phone">Contact Phone</Label>
              <Input
                id="contact-phone"
                type="tel"
                required
                placeholder="(555) 123-4567"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/")}
            >
              Cancel
            </Button>
            <Button type="submit">Post Missing Pet</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
