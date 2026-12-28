import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/**
 * Real width and height of a picture from `public/`, for example `/images/work/map/cover.webp`.
 * `next/image` needs them to reserve the right space, so pictures of any proportion do not shift the layout.
 * Server only. A missing or unreadable file gives a 3:2 frame instead of breaking the build.
 */
export function imageSizeOf(publicPath: string): { width: number; height: number } {
  try {
    const file = path.join(process.cwd(), "public", publicPath);
    const { width, height } = imageSize(fs.readFileSync(file));
    if (width && height) return { width, height };
  } catch {
    // fall through to the default frame
  }
  console.error(`Could not read the size of ${publicPath}, using 1500x1000.`);
  return { width: 1500, height: 1000 };
}
