"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { comments, posts } from "@/db/schema";

const createPostSchema = z.object({
  petName: z.string().trim().min(1, "Pet name is required").max(100),
  species: z.enum(["dog", "cat"], {
    error: "Please select dog or cat",
  }),
  breed: z.string().trim().max(100).optional(),
  description: z.string().trim().min(1, "Description is required").max(2000),
  lastSeenLocation: z
    .string()
    .trim()
    .min(1, "Last seen location is required")
    .max(200),
  lastSeenDate: z
    .string()
    .min(1, "Last seen date is required")
    .transform((val) => new Date(val))
    .refine((date) => !Number.isNaN(date.getTime()), {
      message: "Please enter a valid date",
    })
    .refine(
      (date) => {
        // Allow up to the furthest ahead local timezone (UTC+14) for "today"
        const maxAllowedDate = new Date(Date.now() + 14 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 10);
        return date.toISOString().slice(0, 10) <= maxAllowedDate;
      },
      {
        message: "Last seen date cannot be in the future",
      }
    ),
  contactName: z
    .string()
    .trim()
    .min(1, "Contact name is required")
    .max(100),
  contactPhone: z
    .string()
    .trim()
    .regex(/^\d+$/, "Phone number can only contain digits (0-9)")
    .length(10, "Phone number must be exactly 10 digits"),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Please upload a pet photo")
    .url("Please upload a valid pet photo")
    .refine(
      (val) => {
        try {
          return new URL(val).hostname === "ik.imagekit.io";
        } catch {
          return false;
        }
      },
      { message: "Image must be uploaded via ImageKit" }
    ),
  imageFileId: z.string().trim().min(1, "Please upload a pet photo"),
});

const addCommentSchema = z.object({
  authorName: z.string().trim().min(1, "Your name is required").max(100),
  content: z.string().trim().min(1, "Comment cannot be empty").max(1000),
});

const uuidSchema = z.uuid("Invalid post ID");

export type CreatePostField =
  | "petName"
  | "species"
  | "breed"
  | "description"
  | "lastSeenLocation"
  | "lastSeenDate"
  | "contactName"
  | "contactPhone"
  | "imageUrl"
  | "imageFileId";

export type CreatePostValues = Partial<Record<CreatePostField, string>>;

export type CreatePostState = {
  error?: string;
  fieldErrors?: Partial<Record<CreatePostField, string[]>>;
  values?: CreatePostValues;
};

export type AddCommentState = {
  error?: string;
  success?: boolean;
  fieldErrors?: Partial<Record<"authorName" | "content", string[]>>;
};

export async function createPost(
  _prevState: CreatePostState,
  formData: FormData
): Promise<CreatePostState> {
  const rawValues: CreatePostValues = {
    petName: String(formData.get("petName") ?? ""),
    species: String(formData.get("species") ?? "dog"),
    breed: String(formData.get("breed") ?? ""),
    description: String(formData.get("description") ?? ""),
    lastSeenLocation: String(formData.get("lastSeenLocation") ?? ""),
    lastSeenDate: String(formData.get("lastSeenDate") ?? ""),
    contactName: String(formData.get("contactName") ?? ""),
    contactPhone: String(formData.get("contactPhone") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? ""),
    imageFileId: String(formData.get("imageFileId") ?? ""),
  };

  const parsed = createPostSchema.safeParse({
    petName: rawValues.petName,
    species: rawValues.species,
    breed: rawValues.breed || undefined,
    description: rawValues.description,
    lastSeenLocation: rawValues.lastSeenLocation,
    lastSeenDate: rawValues.lastSeenDate,
    contactName: rawValues.contactName,
    contactPhone: rawValues.contactPhone,
    imageUrl: rawValues.imageUrl,
    imageFileId: rawValues.imageFileId,
  });

  if (!parsed.success) {
    const { fieldErrors, formErrors } = z.flattenError(parsed.error);
    const allMessages = [
      ...formErrors,
      ...Object.values(fieldErrors).flat().filter(Boolean),
    ];
    return {
      error: allMessages.join(" • ") || "Validation failed.",
      fieldErrors,
      values: rawValues,
    };
  }

  const data = parsed.data;
  let createdId: string;

  try {
    const [created] = await db
      .insert(posts)
      .values({
        petName: data.petName,
        species: data.species,
        breed: data.breed || null,
        description: data.description,
        lastSeenLocation: data.lastSeenLocation,
        lastSeenDate: data.lastSeenDate,
        contactInfo: `${data.contactName} — ${data.contactPhone}`,
        imageUrl: data.imageUrl,
        imageFileId: data.imageFileId,
      })
      .returning({ id: posts.id });

    createdId = created.id;
  } catch (error) {
    console.error("Failed to create post:", error);
    return {
      error: "Failed to save the post. Please try again.",
      values: rawValues,
    };
  }

  revalidatePath("/");
  redirect(`/posts/${createdId}`);
}

export async function markPostAsFound(
  postId: string
): Promise<{ error?: string }> {
  const parsedId = uuidSchema.safeParse(postId);
  if (!parsedId.success) {
    return { error: "Invalid post ID." };
  }

  try {
    const [updated] = await db
      .update(posts)
      .set({
        status: "found",
        updatedAt: new Date(),
      })
      .where(eq(posts.id, parsedId.data))
      .returning({ id: posts.id });

    if (!updated) {
      return { error: "Post not found." };
    }
  } catch (error) {
    console.error("Failed to mark post as found:", error);
    return { error: "Failed to update post status. Please try again." };
  }

  revalidatePath("/");
  revalidatePath(`/posts/${parsedId.data}`);
  return {};
}

export async function addComment(
  postId: string,
  _prevState: AddCommentState,
  formData: FormData
): Promise<AddCommentState> {
  const parsedId = uuidSchema.safeParse(postId);
  if (!parsedId.success) {
    return { error: "Invalid post ID." };
  }

  const parsed = addCommentSchema.safeParse({
    authorName: formData.get("authorName"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return {
      error: "Please fix the errors below.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  try {
    const existingPost = await db.query.posts.findFirst({
      where: eq(posts.id, parsedId.data),
      columns: { id: true },
    });

    if (!existingPost) {
      return { error: "Post not found." };
    }

    await db.insert(comments).values({
      postId: parsedId.data,
      authorName: parsed.data.authorName,
      content: parsed.data.content,
    });
  } catch (error) {
    console.error("Failed to add comment:", error);
    return { error: "Failed to post comment. Please try again." };
  }

  revalidatePath(`/posts/${parsedId.data}`);
  revalidatePath("/");
  return { success: true };
}
