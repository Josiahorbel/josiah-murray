import type { Cms, Post, Project } from "./types";

const API = "https://api.webflow.com/v2";

function required(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Set CMS_PROVIDER=local or add Webflow env vars (see README).`,
    );
  }
  return value;
}

function imageUrl(field: unknown): string | null {
  if (!field) return null;
  if (typeof field === "string") return field;
  if (typeof field === "object" && field && "url" in field) {
    const url = (field as { url?: unknown }).url;
    return typeof url === "string" ? url : null;
  }
  return null;
}

function str(field: unknown, fallback = "") {
  return typeof field === "string" ? field : fallback;
}

function bool(field: unknown) {
  return field === true || field === "true";
}

function num(field: unknown, fallback = 0) {
  return typeof field === "number" ? field : fallback;
}

function mapProject(fieldData: Record<string, unknown>): Project {
  return {
    name: str(fieldData.name),
    slug: str(fieldData.slug),
    client: str(fieldData.client),
    location: str(fieldData.location),
    year: str(fieldData.year),
    role: str(fieldData.role),
    description: str(fieldData.description),
    featured: bool(fieldData.featured),
    featuredOrder: num(fieldData.featuredorder ?? fieldData.featuredOrder),
    comingSoon: bool(fieldData.comingsoon ?? fieldData.comingSoon),
    thumbnail: imageUrl(fieldData.thumbnail),
    gallery: Array.isArray(fieldData.gallery)
      ? fieldData.gallery
          .map((item) => imageUrl(item) ?? (typeof item === "string" ? item : null))
          .filter((item): item is string => Boolean(item))
      : [],
    milestones: Array.isArray(fieldData.milestones)
      ? fieldData.milestones
          .map((item) => {
            if (!item || typeof item !== "object") return null;
            const row = item as { title?: unknown; detail?: unknown };
            return {
              title: str(row.title),
              detail: str(row.detail),
            };
          })
          .filter((item): item is { title: string; detail: string } =>
            Boolean(item?.title),
          )
      : [],
    youtubeUrls: Array.isArray(fieldData.youtubeurls ?? fieldData.youtubeUrls)
      ? ((fieldData.youtubeurls ?? fieldData.youtubeUrls) as unknown[])
          .map((item) => str(item))
          .filter(Boolean)
      : str(fieldData.youtubeurl ?? fieldData.youtubeUrl)
        ? [str(fieldData.youtubeurl ?? fieldData.youtubeUrl)]
        : [],
    body: str(fieldData.body),
    seoTitle: str(fieldData.seotitle ?? fieldData.seoTitle),
    seoDescription: str(fieldData.seodescription ?? fieldData.seoDescription),
  };
}

function mapPost(fieldData: Record<string, unknown>): Post {
  return {
    title: str(fieldData.title),
    slug: str(fieldData.slug),
    date: str(fieldData.date),
    excerpt: str(fieldData.excerpt),
    body: str(fieldData.body),
    cover: imageUrl(fieldData.cover),
    seoTitle: str(fieldData.seotitle ?? fieldData.seoTitle),
    seoDescription: str(fieldData.seodescription ?? fieldData.seoDescription),
  };
}

type WebflowItem = { fieldData: Record<string, unknown> };

async function fetchCollection(collectionId: string): Promise<WebflowItem[]> {
  const token = required("WEBFLOW_API_TOKEN");
  const items: WebflowItem[] = [];
  let offset = 0;

  while (true) {
    const url = new URL(`${API}/collections/${collectionId}/items/live`);
    url.searchParams.set("limit", "100");
    url.searchParams.set("offset", String(offset));

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
      next: { revalidate: 60, tags: ["cms"] },
    });

    if (!res.ok) {
      throw new Error(`Webflow CMS error ${res.status}: ${await res.text()}`);
    }

    const data = (await res.json()) as { items?: WebflowItem[] };
    const page = data.items ?? [];
    items.push(...page);
    if (page.length < 100) break;
    offset += 100;
  }

  return items;
}

export const webflowCms: Cms = {
  async getProjects() {
    const collectionId = required("WEBFLOW_PROJECTS_COLLECTION_ID");
    const items = await fetchCollection(collectionId);
    return items.map((item) => mapProject(item.fieldData));
  },
  async getProject(slug) {
    const projects = await this.getProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  },
  async getPosts() {
    const collectionId = required("WEBFLOW_POSTS_COLLECTION_ID");
    const items = await fetchCollection(collectionId);
    return items
      .map((item) => mapPost(item.fieldData))
      .sort((a, b) => b.date.localeCompare(a.date));
  },
  async getPost(slug) {
    const posts = await this.getPosts();
    return posts.find((post) => post.slug === slug) ?? null;
  },
};
