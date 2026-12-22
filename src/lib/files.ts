export const MAX_MB = 8;
export type Shrunk = { ok: true; src: string } | { ok: false; why: string };
/** Checks a photo and makes a small copy, because the prototype keeps photos in browser storage. */
export async function shrink(f: File, max = 900): Promise<Shrunk> {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return { ok: false, why: `${f.name} is not a JPG, PNG or WebP photo.` };
  if (f.size > MAX_MB * 1048576) return { ok: false, why: `${f.name} is ${(f.size / 1048576).toFixed(1)} MB. The limit is ${MAX_MB} MB.` };
  try {
    const b = await createImageBitmap(f), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas');
    c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height);
    return { ok: true, src: c.toDataURL('image/jpeg', 0.72) };
  } catch { return { ok: false, why: `${f.name} could not be opened. The file may be damaged.` }; }
}
