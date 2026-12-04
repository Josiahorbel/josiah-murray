export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "g0plsk9e";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/** Dated Sanity API version. Public reads do not need a token. */
export const apiVersion = "2026-12-04";

/** How long blog pages stay fresh before the next request regenerates them. */
export const blogRevalidateSeconds = 60;
