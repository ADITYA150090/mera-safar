// src/app/api/gallery/route.ts
import { NextResponse } from "next/server";

interface CloudinaryResource {
  secure_url: string;
  public_id: string;
}

interface CloudinaryResponse {
  resources: CloudinaryResource[];
  next_cursor?: string;
}

export async function GET(req: Request) {
  try {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "Missing Cloudinary credentials" },
        { status: 500 }
      );
    }

    // Get cursor from query params
    const { searchParams } = new URL(req.url);
    const nextCursor = searchParams.get("nextCursor");

    const url = new URL(
      `https://api.cloudinary.com/v1_1/${cloudName}/resources/image`
    );
    url.searchParams.set("max_results", "15");
    if (nextCursor) url.searchParams.set("next_cursor", nextCursor);

    const res = await fetch(url.toString(), {
      headers: {
        Authorization:
          "Basic " + Buffer.from(`${apiKey}:${apiSecret}`).toString("base64"),
      },
      cache: "no-store",
    });

    const data = (await res.json()) as CloudinaryResponse;

    const formatted = data.resources.map((img) => ({
      src: img.secure_url,
      alt: img.public_id,
    }));

    return NextResponse.json({
      images: formatted,
      nextCursor: data.next_cursor ?? null,
    });
  } catch {
    // Do not log `err` if you don’t need it, avoids ESLint warning
    return NextResponse.json(
      { error: "Failed to load images" },
      { status: 500 }
    );
  }
}
