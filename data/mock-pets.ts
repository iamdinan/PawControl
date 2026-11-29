export type PetSpecies = "dog" | "cat";
export type PetStatus = "missing" | "found";

export interface PetComment {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface PetPost {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  color: string;
  status: PetStatus;
  lastSeenLocation: string;
  lastSeenDate: string;
  description: string;
  imageUrl: string;
  contactName: string;
  contactPhone: string;
  createdAt: string;
  comments: PetComment[];
}

export const mockPets: PetPost[] = [
  {
    id: "luna-golden-retriever",
    name: "Luna",
    species: "dog",
    breed: "Golden Retriever",
    color: "Golden",
    status: "missing",
    lastSeenLocation: "Cedar Park Trail, near Oak St",
    lastSeenDate: "2026-11-24",
    description:
      "Friendly 3-year-old Golden Retriever wearing a red nylon collar with a brass bone tag. She is microchipped and responds to her name, though she may be shy around loud traffic.",
    imageUrl: "/images/luna.svg",
    contactName: "Maya Lin",
    contactPhone: "(555) 234-8910",
    createdAt: "2026-11-24T16:30:00Z",
    comments: [
      {
        id: "c-1",
        authorName: "Daniel Brooks",
        content:
          "I think I saw a golden retriever near the Oak St community garden around 5:15 PM heading north.",
        createdAt: "2026-11-24T17:45:00Z",
      },
      {
        id: "c-2",
        authorName: "Maya Lin",
        content:
          "Thank you Daniel! Heading over to the community garden right now to check.",
        createdAt: "2026-11-24T18:02:00Z",
      },
    ],
  },
  {
    id: "max-russian-blue",
    name: "Max",
    species: "cat",
    breed: "Russian Blue Mix",
    color: "Slate Gray",
    status: "missing",
    lastSeenLocation: "Maple Avenue & 4th Street",
    lastSeenDate: "2026-11-25",
    description:
      "Indoor-only gray cat who slipped out the back porch door. He has bright green eyes, no collar, and a small white patch on his chest. Likely hiding under porches or parked cars.",
    imageUrl: "/images/max.svg",
    contactName: "Elena Torres",
    contactPhone: "(555) 481-2204",
    createdAt: "2026-11-25T09:15:00Z",
    comments: [
      {
        id: "c-3",
        authorName: "Samira Patel",
        content:
          "Will keep an eye out on our block! Try leaving his litter box or a worn shirt near the porch.",
        createdAt: "2026-11-25T11:20:00Z",
      },
    ],
  },
  {
    id: "mochi-calico",
    name: "Mochi",
    species: "cat",
    breed: "Domestic Shorthair (Calico)",
    color: "White, Orange & Black",
    status: "found",
    lastSeenLocation: "Riverside Elementary School",
    lastSeenDate: "2026-11-22",
    description:
      "Small calico cat with an orange ear and a pink breakaway collar. She wandered into the school courtyard and was safely reunited with her family after a neighbor spotted this post.",
    imageUrl: "/images/mochi.svg",
    contactName: "Noah Kim",
    contactPhone: "(555) 792-3341",
    createdAt: "2026-11-22T14:00:00Z",
    comments: [
      {
        id: "c-4",
        authorName: "Grace Miller",
        content:
          "She was curled up by the bike racks at Riverside! So glad we could get her home.",
        createdAt: "2026-11-22T16:10:00Z",
      },
      {
        id: "c-5",
        authorName: "Noah Kim",
        content: "Mochi is home safe and sound. Thank you everyone for sharing!",
        createdAt: "2026-11-22T18:30:00Z",
      },
    ],
  },
  {
    id: "charlie-beagle",
    name: "Charlie",
    species: "dog",
    breed: "Beagle",
    color: "Tri-color (Brown, Black & White)",
    status: "missing",
    lastSeenLocation: "Greenwood Farmers Market",
    lastSeenDate: "2026-11-26",
    description:
      "Energetic 5-year-old Beagle who got spooked by a delivery truck and slipped his leash. Wearing a blue harness. Very food-motivated and friendly with people and other dogs.",
    imageUrl: "/images/charlie.svg",
    contactName: "Liam O'Connor",
    contactPhone: "(555) 619-0478",
    createdAt: "2026-11-26T12:10:00Z",
    comments: [],
  },
];

export function getPetById(id: string): PetPost | undefined {
  return mockPets.find((pet) => pet.id === id);
}
