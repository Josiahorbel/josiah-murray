export function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      className={`blog-play-badge${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <span className="blog-play-badge-icon" />
    </span>
  );
}
