type HandDrawnVProps = {
  /** Source glyph points down; rotate for other directions. */
  direction?: "up" | "down" | "left" | "right";
  className?: string;
};

export function HandDrawnV({
  direction = "right",
  className,
}: HandDrawnVProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`hand-drawn-v is-${direction}${className ? ` ${className}` : ""}`}
      src="/images/icons/v-variation.webp"
      alt=""
      width={18}
      height={18}
      decoding="async"
      aria-hidden="true"
    />
  );
}
