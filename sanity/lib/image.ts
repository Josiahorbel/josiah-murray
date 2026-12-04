import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function imageHasAsset(
  image: SanityImage | null | undefined,
): image is SanityImage {
  return Boolean(image?.asset?._id);
}

export function imageUrl(
  image: SanityImage | null | undefined,
  width: number,
  height?: number,
) {
  if (!imageHasAsset(image)) return null;

  const dimensions = image.asset?.metadata?.dimensions;
  const intrinsicWidth = dimensions?.width;
  const intrinsicHeight = dimensions?.height;
  const displayHeight =
    height ??
    (intrinsicWidth && intrinsicHeight
      ? Math.max(1, Math.round((width / intrinsicWidth) * intrinsicHeight))
      : Math.max(1, Math.round(width * 0.66)));

  const request = urlFor(image).width(width).auto("format");
  const src = height
    ? request.height(displayHeight).fit("crop").url()
    : request.url();

  return { src, width, height: displayHeight };
}
