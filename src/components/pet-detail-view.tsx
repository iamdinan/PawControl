"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle2, MapPin, Phone } from "lucide-react";

import { PetStatusBadge } from "@/components/pet-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  addComment,
  markPostAsFound,
  type AddCommentState,
} from "@/actions/posts";
import type { Comment, Post } from "@/db/schema";

interface PetDetailViewProps {
  post: Post & { comments: Comment[] };
  isOwner: boolean;
  currentUserName: string | null;
}

const INITIAL_COMMENT_STATE: AddCommentState = {};

/**
 * Interactive pet detail view wired to Server Actions for status updates and comments.
 */
export function PetDetailView({
  post,
  isOwner,
  currentUserName,
}: PetDetailViewProps) {
  const [isMarkingFound, startMarkFoundTransition] = React.useTransition();
  const [markFoundError, setMarkFoundError] = React.useState<string | null>(
    null
  );

  const boundAddComment = addComment.bind(null, post.id);
  const [commentState, commentAction, isPostingComment] = React.useActionState(
    boundAddComment,
    INITIAL_COMMENT_STATE
  );
  const commentFormRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (commentState.success) {
      commentFormRef.current?.reset();
    }
  }, [commentState]);

  function handleMarkAsFound() {
    setMarkFoundError(null);
    startMarkFoundTransition(async () => {
      const result = await markPostAsFound(post.id);
      if (result.error) {
        setMarkFoundError(result.error);
      }
    });
  }

  const formattedLastSeenDate = new Date(post.lastSeenDate).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <>
      <Card className="mb-8 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-4/3 w-full bg-muted md:aspect-auto md:min-h-80">
            <Image
              src={post.imageUrl}
              alt={
                post.breed
                  ? `${post.petName}, a ${post.breed}`
                  : `${post.petName}, a ${post.species}`
              }
              fill
              loading="eager"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight">
                    {post.petName}
                  </h1>
                  <Badge variant="outline" className="capitalize">
                    {post.species}
                  </Badge>
                </div>
                <PetStatusBadge status={post.status} />
              </div>

              {post.breed && (
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Breed:</span>{" "}
                  {post.breed}
                </p>
              )}

              <p className="text-sm leading-relaxed text-foreground/90">
                {post.description}
              </p>

              <div className="space-y-2 border-t pt-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-foreground" />
                  <span>
                    <strong className="font-medium text-foreground">
                      Last seen:
                    </strong>{" "}
                    {post.lastSeenLocation}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="size-4 shrink-0 text-foreground" />
                  <span>
                    <strong className="font-medium text-foreground">Date:</strong>{" "}
                    {formattedLastSeenDate}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg bg-muted/60 p-4 text-sm">
                <p className="mb-2 font-medium text-foreground">
                  Contact Information
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="size-4 shrink-0" />
                  {post.contactInfo}
                </p>
              </div>

              {markFoundError && (
                <p
                  role="alert"
                  className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  {markFoundError}
                </p>
              )}

              {post.status === "missing" && isOwner && (
                <Button
                  className="w-full"
                  disabled={isMarkingFound}
                  onClick={handleMarkAsFound}
                >
                  <CheckCircle2 className="size-4" />
                  {isMarkingFound ? "Updating..." : "Mark as Found"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      <section aria-label="Community comments" className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Sightings &amp; Comments ({post.comments.length})
        </h2>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Add a Sighting or Comment</CardTitle>
            <CardDescription>
              Share any updates or sightings to help reunite {post.petName}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentUserName ? (
              <form
                ref={commentFormRef}
                action={commentAction}
                className="space-y-4"
              >
                {commentState.error && (
                  <p
                    role="alert"
                    className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
                  >
                    {commentState.error}
                  </p>
                )}

                <p className="text-xs text-muted-foreground">
                  Posting as{" "}
                  <span className="font-medium text-foreground">
                    {currentUserName}
                  </span>
                </p>

                <div className="space-y-2">
                  <Label htmlFor="comment-content">Comment</Label>
                  <Textarea
                    id="comment-content"
                    name="content"
                    required
                    rows={3}
                    placeholder="Share where and when you saw this pet..."
                  />
                  {commentState.fieldErrors?.content?.[0] && (
                    <p className="text-xs text-destructive">
                      {commentState.fieldErrors.content[0]}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={isPostingComment}>
                    {isPostingComment ? "Posting..." : "Post Comment"}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-sm text-muted-foreground">
                  Sign in to share a sighting or comment.
                </p>
                <Button
                  size="sm"
                  nativeButton={false}
                  render={<Link href="/sign-in" />}
                >
                  Sign In
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {post.comments.length === 0 ? (
          <Card>
            <CardContent className="py-6 text-center text-sm text-muted-foreground">
              No sightings or comments yet. Be the first to share an update.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {post.comments.map((comment) => (
              <Card key={comment.id} size="sm">
                <CardHeader>
                  <CardTitle>
                    {comment.userId && comment.authorName
                      ? comment.authorName
                      : "Deleted user"}
                  </CardTitle>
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
