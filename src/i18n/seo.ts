import { posix } from 'node:path';
import profile from '../assets/images/profile.png';

/** Used when a page has no picture of its own. */
export const DEFAULT_OG_IMAGE = profile;

/** Lets a relative path written in a post body be turned into an imported image. */
const assets = import.meta.glob<{ default: ImageMetadata }>(
  '/src/**/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG}',
  { eager: true },
);

/** A post's social image: its `image` field, else the first picture in its body. */
export function postImage(
  image?: ImageMetadata,
  body = '',
  filePath = '',
): ImageMetadata | string | undefined {
  if (image) return image;
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const match = text.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)|<img\b[^>]*?\ssrc=["']([^"']+)["']/);
  const src = match?.[1] ?? match?.[2];
  if (!src) return;
  // Root-relative (public/) and remote URLs work as they are.
  if (/^(\/|https?:\/\/)/.test(src)) return src;
  return assets[`/${posix.join(posix.dirname(filePath), decodeURI(src))}`]?.default;
}
