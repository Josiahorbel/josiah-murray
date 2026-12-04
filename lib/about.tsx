import type { ReactNode } from "react";

export type AboutSection = {
  title: string;
  body: ReactNode;
  /** Smaller line under the section title */
  subtitle?: string;
  /** Path under /public, or null for a placeholder frame */
  image: string | null;
  /** CSS object-position when the frame crops the photo */
  imagePosition?: string;
  /** Extra vertical shift inside the frame (e.g. "8%") */
  imageShiftY?: string;
};

export type AboutChapter = {
  id: string;
  label: string;
  /** Small timeline node icon under /public */
  icon: string;
  era: string;
  title: string;
  tone: "paper" | "summer" | "winter" | "spring" | "mist" | "midnight";
  summary: string;
  sections: AboutSection[];
};

export const aboutChapters: AboutChapter[] = [
  {
    id: "starting-out",
    label: "01",
    icon: "/images/icons/study-icon.webp",
    era: "2022",
    title: "Working and Studying",
    tone: "paper",
    summary: "Degree & first freelance",
    sections: [
      {
        title: "Working and Studying",
        image: "/images/journey/starting-out.jpg",
        body: "During my film school studies, I took it upon myself to work with local charities to produce brand videos, event summary videos, and tell stories that really connected with the local community and beyond.",
      },
    ],
  },
  {
    id: "version3",
    label: "02",
    icon: "/images/icons/version-3-icon.webp",
    era: "2023",
    title: "version3",
    tone: "summer",
    summary: "Production company",
    sections: [
      {
        title: "building a production company",
        image: "/images/journey/building-a-production-company.jpg",
        body: "With an accelerating freelance career, I decided to form a production company with two more talented filmmakers. Here, we were able to share the workload and work on really exciting projects.",
      },
      {
        title: "version3",
        image: "/images/journey/version3.jpg",
        body: "Version3 was a project that I worked on alongside my studies. Outside of university hours, we were constantly planning new shoots, films, and making sure we got everything right, from the shot list to all our legal and compliance needs. We built a foundation to work with bigger agencies and brands to make a mark in Manchester.",
      },
    ],
  },
  {
    id: "documentaries",
    label: "03",
    icon: "/images/icons/camera-icon.webp",
    era: "2024",
    title: "documentaries",
    tone: "winter",
    summary: "Long-form stories",
    sections: [
      {
        title: "documentaries",
        image: "/images/journey/documentaries.jpg",
        body: "The path widened into documentary. Two films are still in production: one for Noa's Place and another for Unmasked Mental Health. Stories that need patience, trust and a camera that stays with people.",
      },
      {
        title: "Currently in production",
        image:
          "/images/journey/4_Noasplace_documentary_still__Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
        body: "Both films are still moving: Noa's Place and Unmasked Mental Health. Long days of access, quiet interviews and edits that refuse to rush. Placeholder copy for the process, the partners, and where each film sits today.",
      },
    ],
  },
  {
    id: "trusted-by-agencies",
    label: "04",
    icon: "/images/icons/trusted-agencies-icon.webp",
    era: "2024–2025",
    title: "trusted by agencies",
    tone: "spring",
    summary: "Agency commissions",
    sections: [
      {
        title: "trusted by agencies",
        image: "/images/studio/3.jpg",
        body: (
          <>
            Other production companies started calling. I produced video content
            for <strong>Salford University</strong>,{" "}
            <strong>the Electoral Commission</strong> and{" "}
            <strong>Mappin &amp; Webb</strong>, commissioned through large
            Manchester agencies <strong>McCann</strong>,{" "}
            <strong>Carucell</strong> and <strong>ThunderHawk</strong>.
          </>
        ),
      },
      {
        title: "graduating film school",
        image: "/images/journey/graduating-film-school.png",
        body: "Not only did I proudly graduate with a degree that focused on storytelling and cinematography, I've laid solid foundations to work on many fantastic projects around my local area and across the North.",
      },
    ],
  },
  {
    id: "across-the-north",
    label: "05",
    icon: "/images/icons/north-icon.webp",
    era: "2025",
    title: "across the north",
    tone: "mist",
    summary: "West Yorkshire & Manchester",
    sections: [
      {
        title: "across the north",
        image: "/images/journey/across-the-north.jpg",
        body: "An active videographer working with businesses across West Yorkshire and Manchester: UKREiiF, Salford University, recruitment agencies and short films. Different rooms, same job: make it look like it matters.",
      },
      {
        title: "Progressing in cinematography",
        image:
          "/images/journey/fitness_commercial_BTS_photo_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
        body: "From each shoot, I was working on improving the lighting, composition, and overall story that I was telling. A big priority for me has always been to create the best image possible.",
      },
    ],
  },
  {
    id: "dean-clough-studio",
    label: "06",
    icon: "/images/icons/studio-icon.webp",
    era: "now",
    title: "finally, a studio",
    tone: "midnight",
    summary: "Dean Clough, Halifax",
    sections: [
      {
        title: "finally, a studio",
        image: "/images/journey/dean-clough-studio.jpeg",
        body: "I now have a small studio at Dean Clough, where all the kit is stored, the edits happen, the sound design, the colour grading, it all happens in this room. A small space, and one that I'm extremely proud to call my own.",
      },
      {
        title: "the present day",
        image:
          "/images/journey/josiah_murray_videographer_present_day_halifax_west_yorkshire.jpg",
        body: "With multiple charity documentaries in production, one short film in post-production, and becoming a brand and media consultant for many charities across the UK as part of my side project, we're telling more stories than ever.",
      },
    ],
  },
];
