export function formatBlogDate(
  iso: string,
  month: "short" | "long" = "short",
) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "Europe/London",
  });
}
