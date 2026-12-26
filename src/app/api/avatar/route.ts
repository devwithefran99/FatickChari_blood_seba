import { getSession } from "@/lib/session";

const MAX_BYTES = 1024 * 1024;

const fail = (message: string, status: number) => Response.json({ message }, { status });

// The upload goes through this route so the ImageBB key never reaches the browser.
export async function POST(request: Request) {
  if (!(await getSession())) return fail("Please log in first", 401);

  const form = await request.formData().catch(() => null);
  const image = form?.get("image");
  if (!(image instanceof File) || !image.type.startsWith("image/")) {
    return fail("Choose an image file", 400);
  }
  if (image.size > MAX_BYTES) return fail("The image is too large", 413);

  const key = process.env.IMGBB_API_KEY;
  if (!key) return fail("Photo upload is not set up yet", 503);

  const body = new FormData();
  body.append("key", key);
  body.append("image", image);
  const response = await fetch("https://api.imgbb.com/1/upload", { method: "POST", body });
  const result = await response.json().catch(() => null);
  if (!response.ok) return fail("ImageBB did not accept the photo", 502);

  return Response.json({ url: result.data.url });
}
