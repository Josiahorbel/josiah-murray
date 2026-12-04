import { client } from "./client";
import { blogRevalidateSeconds } from "../env";

type SanityFetchOptions = {
  params?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number;
};

export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
  revalidate = blogRevalidateSeconds,
}: SanityFetchOptions & { query: string }): Promise<T> {
  return client.fetch<T>(query, params, {
    next: {
      revalidate,
      tags,
    },
  });
}
