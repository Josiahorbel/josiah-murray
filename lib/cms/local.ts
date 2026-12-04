import type { Cms, Project } from "./types";
import projects from "@/content/projects.json";

const projectList = projects as Project[];

export const localCms: Cms = {
  async getProjects() {
    return projectList;
  },
  async getProject(slug) {
    return projectList.find((project) => project.slug === slug) ?? null;
  },
};
