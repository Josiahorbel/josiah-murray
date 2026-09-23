import { localCms } from "./local";
import type { Cms } from "./types";
import { webflowCms } from "./webflow";

export type { Post, Project } from "./types";

export function getCms(): Cms {
  return process.env.CMS_PROVIDER === "webflow" ? webflowCms : localCms;
}

export async function getProjects() {
  return getCms().getProjects();
}

export async function getProject(slug: string) {
  return getCms().getProject(slug);
}

export async function getPosts() {
  return getCms().getPosts();
}

export async function getPost(slug: string) {
  return getCms().getPost(slug);
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
}
