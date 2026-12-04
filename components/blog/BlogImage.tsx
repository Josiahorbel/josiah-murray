import Image from "next/image";
import { imageUrl } from "@/sanity/lib/image";
import type { SanityImage } from "@/sanity/lib/types";

type BlogImageProps = {
  image: SanityImage | null | undefined;
  alt?: string | null;
  width: number;
  height?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function BlogImage({
  image,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
}: BlogImageProps) {
  const built = imageUrl(image, width, height);
  if (!built) return null;

  const lqip = image?.asset?.metadata?.lqip;
  const blur = lqip?.startsWith("data:") ? lqip : undefined;

  return (
    <Image
      src={built.src}
      alt={alt ?? image?.alt ?? ""}
      width={built.width}
      height={built.height}
      sizes={sizes}
      priority={priority}
      className={className}
      placeholder={blur ? "blur" : "empty"}
      blurDataURL={blur}
    />
  );
}
