import { existsSync } from "node:fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { comments, posts } from "./schema.ts";

if (existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set in .env.local or environment");
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const db = drizzle(pool);

  try {
    const existing = await db.select({ id: posts.id }).from(posts).limit(1);
    if (existing.length > 0) {
      console.log("Database already seeded. Skipping.");
      return;
    }

    const insertedPosts = await db
      .insert(posts)
      .values([
        {
          petName: "Luna",
          species: "dog",
          breed: "Golden Retriever",
          description:
            "Friendly 3-year-old Golden Retriever wearing a red nylon collar with a brass bone tag. She is microchipped and responds to her name, though she may be shy around loud traffic.",
          lastSeenLocation: "Cedar Park Trail, near Oak St",
          lastSeenDate: new Date("2026-11-24T16:30:00Z"),
          contactInfo: "Maya Lin — (555) 234-8910",
          imageUrl: "/images/luna.svg",
          status: "missing",
        },
        {
          petName: "Max",
          species: "cat",
          breed: "Russian Blue Mix",
          description:
            "Indoor-only gray cat who slipped out the back porch door. He has bright green eyes, no collar, and a small white patch on his chest. Likely hiding under porches or parked cars.",
          lastSeenLocation: "Maple Avenue & 4th Street",
          lastSeenDate: new Date("2026-11-25T09:15:00Z"),
          contactInfo: "Elena Torres — (555) 481-2204",
          imageUrl: "/images/max.svg",
          status: "missing",
        },
        {
          petName: "Mochi",
          species: "cat",
          breed: "Domestic Shorthair (Calico)",
          description:
            "Small calico cat with an orange ear and a pink breakaway collar. She wandered into the school courtyard and was safely reunited with her family after a neighbor spotted this post.",
          lastSeenLocation: "Riverside Elementary School",
          lastSeenDate: new Date("2026-11-22T14:00:00Z"),
          contactInfo: "Noah Kim — (555) 792-3341",
          imageUrl: "/images/mochi.svg",
          status: "found",
        },
        {
          petName: "Charlie",
          species: "dog",
          breed: "Beagle",
          description:
            "Energetic 5-year-old Beagle who got spooked by a delivery truck and slipped his leash. Wearing a blue harness. Very food-motivated and friendly with people and other dogs.",
          lastSeenLocation: "Greenwood Farmers Market",
          lastSeenDate: new Date("2026-11-26T12:10:00Z"),
          contactInfo: "Liam O'Connor — (555) 619-0478",
          imageUrl: "/images/charlie.svg",
          status: "missing",
        },
      ])
      .returning({ id: posts.id, petName: posts.petName });

    const postIdByName = new Map(
      insertedPosts.map((post) => [post.petName, post.id])
    );

    const lunaId = postIdByName.get("Luna");
    const maxId = postIdByName.get("Max");
    const mochiId = postIdByName.get("Mochi");

    const seedComments: { postId: string; authorName: string; content: string }[] = [];

    if (lunaId) {
      seedComments.push(
        {
          postId: lunaId,
          authorName: "Daniel Brooks",
          content:
            "I think I saw a golden retriever near the Oak St community garden around 5:15 PM heading north.",
        },
        {
          postId: lunaId,
          authorName: "Maya Lin",
          content:
            "Thank you Daniel! Heading over to the community garden right now to check.",
        }
      );
    }

    if (maxId) {
      seedComments.push({
        postId: maxId,
        authorName: "Samira Patel",
        content:
          "Will keep an eye out on our block! Try leaving his litter box or a worn shirt near the porch.",
      });
    }

    if (mochiId) {
      seedComments.push(
        {
          postId: mochiId,
          authorName: "Grace Miller",
          content:
            "She was curled up by the bike racks at Riverside! So glad we could get her home.",
        },
        {
          postId: mochiId,
          authorName: "Noah Kim",
          content:
            "Mochi is home safe and sound. Thank you everyone for sharing!",
        }
      );
    }

    if (seedComments.length > 0) {
      await db.insert(comments).values(seedComments);
    }

    console.log(
      `Seeded ${insertedPosts.length} posts and ${seedComments.length} comments.`
    );
  } finally {
    await pool.end();
  }
}

seed().catch((error) => {
  console.error("Failed to seed database:", error);
  process.exit(1);
});
