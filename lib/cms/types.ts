export type ProjectMilestone = {
  title: string;
  detail: string;
};

export type Project = {
  name: string;
  slug: string;
  client: string;
  location: string;
  year: string;
  role: string;
  description: string;
  featured: boolean;
  featuredOrder: number;
  /** Shown in lists but not clickable; case study page still exists. */
  comingSoon?: boolean;
  thumbnail: string | null;
  gallery: string[];
  milestones: ProjectMilestone[];
  /** One or more YouTube watch URLs / ids */
  youtubeUrls: string[];
  body: string;
  seoTitle: string;
  seoDescription: string;
};

export type Post = {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  body: string;
  cover: string | null;
  seoTitle: string;
  seoDescription: string;
};

export type Cms = {
  getProjects(): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getPosts(): Promise<Post[]>;
  getPost(slug: string): Promise<Post | null>;
};
