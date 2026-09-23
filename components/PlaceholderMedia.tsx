import Image from "next/image";

type PlaceholderMediaProps = {
  label: string;
  aspect?: string;
  src?: string | null;
  alt?: string;
  className?: string;
  tape?: "summer" | "winter" | "spring";
  sizes?: string;
  objectPosition?: string;
  priority?: boolean;
};

export function PlaceholderMedia({
  label,
  aspect = "16 / 9",
  src,
  alt,
  className = "",
  tape,
  sizes = "(max-width: 860px) 92vw, 50vw",
  objectPosition = "center",
  priority = false,
}: PlaceholderMediaProps) {
  return (
    <div
      className={`placeholder ${src ? "has-media" : ""} ${className}`.trim()}
      style={{ aspectRatio: aspect }}
      aria-label={src ? undefined : label}
    >
      {tape ? <span className={`tape tape-${tape}`} aria-hidden="true" /> : null}
      {src ? (
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover", objectPosition }}
        />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
