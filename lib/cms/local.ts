import type { Cms, Post, Project } from "./types";
import projects from "@/content/projects.json";
import posts from "@/content/posts.json";

const projectList = projects as Project[];
const postList = posts as Post[];

export const localCms: Cms = {
  async getProjects() {
    return projectList;
  },
  async getProject(slug) {
    return projectList.find((project) => project.slug === slug) ?? null;
  },
  async getPosts() {
    return [...postList].sort((a, b) => b.date.localeCompare(a.date));
  },
  async getPost(slug) {
    return postList.find((post) => post.slug === slug) ?? null;
  },
};
