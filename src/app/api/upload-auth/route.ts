import { headers } from "next/headers";
import { getUploadAuthParams } from "@imagekit/next/server";

import { auth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rateLimit = await checkRateLimit(
    `upload-auth:${session.user.id}`,
    10,
    600
  );

  if (!rateLimit.allowed) {
    return Response.json(
      {
        error:
          "Too many upload requests. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;

  if (!privateKey || !publicKey) {
    return Response.json(
      { error: "ImageKit credentials are not configured." },
      { status: 500 }
    );
  }

  const { token, expire, signature } = getUploadAuthParams({
    privateKey,
    publicKey,
  });

  return Response.json({
    token,
    expire,
    signature,
    publicKey,
  });
}
