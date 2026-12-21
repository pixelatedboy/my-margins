import { closeSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

/** Used when a page has no picture of its own. */
export const DEFAULT_OG_IMAGE = '/profile.png';

/** A post's social image: its `image` field, else the first picture in its body. */
export function postImage(image?: string, body = ''): string | undefined {
  if (image) return image;
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const match = text.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)|<img\b[^>]*?\ssrc=["']([^"']+)["']/);
  const src = match?.[1] ?? match?.[2];
  // Only root-relative (public/) or remote URLs resolve correctly outside the post.
  return src && /^(\/|https?:\/\/)/.test(src) ? src : undefined;
}

/** Width and height of a PNG in public/, so link previews can lay out before downloading it. */
export function pngSize(src: string): { width: number; height: number } | undefined {
  if (!src.startsWith('/') || !src.toLowerCase().endsWith('.png')) return;
  try {
    const header = Buffer.alloc(24);
    const file = openSync(join(process.cwd(), 'public', decodeURIComponent(src)), 'r');
    try {
      readSync(file, header, 0, 24, 0);
    } finally {
      closeSync(file);
    }
    return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
  } catch {
    return;
  }
}
