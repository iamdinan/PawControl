import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";

import { PetDetailView } from "@/components/pet-detail-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { db } from "@/db";
import { comments, posts } from "@/db/schema";
import { auth } from "@/lib/auth";

export default function PetDetailPage({
  params,
}: PageProps<"/posts/[id]">) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <ArrowLeft className="size-4" />
          Back to all pets
        </Button>
      </div>

      <Suspense
        fallback={
          <Card className="p-6 text-sm text-muted-foreground">
            Loading pet details...
          </Card>
        }
      >
        <PetDetailContent params={params} />
      </Suspense>
    </main>
  );
}

async function PetDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const parsedId = z.uuid().safeParse(id);
  if (!parsedId.success) {
    notFound();
  }

  const [post, session] = await Promise.all([
    db.query.posts.findFirst({
      where: eq(posts.id, parsedId.data),
      with: {
        comments: {
          orderBy: [desc(comments.createdAt)],
        },
      },
    }),
    auth.api.getSession({
      headers: await headers(),
    }),
  ]);

  if (!post) {
    notFound();
  }

  const isOwner = Boolean(
    session?.user.id && post.userId && post.userId === session.user.id
  );

  return (
    <PetDetailView
      post={post}
      isOwner={isOwner}
      currentUserName={session?.user.name ?? null}
    />
  );
}
