const MAX_SIDE = 512;

/** Phone photos are several MB. A 512px JPEG is plenty for an avatar. */
export async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not read that image"))),
      "image/jpeg",
      0.85,
    ),
  );
}

export async function uploadAvatar(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", await shrinkImage(file), "avatar.jpg");
  const response = await fetch("/api/avatar", { method: "POST", body: form });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message ?? "Could not upload the photo");
  return data.url;
}
