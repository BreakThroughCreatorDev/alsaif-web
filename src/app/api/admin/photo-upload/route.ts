import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { BLOB_PREFIX, isPhotoKey } from "@/lib/images";
import { photoManagerEnabled } from "@/lib/launch";

/**
 * Issues short-lived upload tokens so the /admin page can send photos straight
 * from the browser to Vercel Blob (no size limit from the server in between).
 */
export async function POST(request: Request) {
  if (!photoManagerEnabled) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const body = (await request.json()) as HandleUploadBody;
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isAdmin())) throw new Error("Please log in again.");
        const key = pathname.startsWith(BLOB_PREFIX) ? pathname.slice(BLOB_PREFIX.length).split("/")[0] : "";
        if (!isPhotoKey(key)) throw new Error("Unknown photo.");
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
          maximumSizeInBytes: 20 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Upload failed." }, { status: 400 });
  }
}
