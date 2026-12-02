export type AboutSection = {
  title: string;
  body: string;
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
    era: "2022",
    title: "starting out",
    tone: "paper",
    summary: "Degree & first freelance",
    sections: [
      {
        title: "starting out",
        image: "/images/journey/starting-out.jpg",
        body: "A degree, a camera bag, and the first freelance days. Learning rooms, lenses and how to keep rolling when the brief is bigger than the kit list. Building the craft before anyone was watching.",
      },
      {
        title: "graduating film school",
        subtitle:
          "graduated in 2025. This journey follows Josiah on his freelance path alongside his studies",
        image: "/images/journey/graduating-film-school.png",
        body: "Walking out of film school with a reel that felt unfinished and a head full of reference frames. The real education started the week after: day rates, call sheets, and learning how to listen on set.",
      },
    ],
  },
  {
    id: "version3",
    label: "02",
    era: "2023",
    title: "version3",
    tone: "summer",
    summary: "Production company",
    sections: [
      {
        title: "version3",
        image: "/images/journey/version3.jpg",
        body: "Alongside my studies I started a production company called Version3. We made work for NatWest, a tech startup called Snippit Mirrors, and clothing commercials for STA and FirstPlace. Real clients, real deadlines, while still in the classroom.",
      },
      {
        title: "building a production company",
        image: "/images/journey/building-a-production-company.jpg",
        body: "Invoices, treatments, kit lists and late-night edits. Version3 was the crash course in running a room, not just filling it. Learning how to brief a crew, protect a schedule, and still leave space for the shot that makes the cut.",
      },
    ],
  },
  {
    id: "documentaries",
    label: "03",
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
        image: "/images/journey/currently-in-production.png",
        body: "Both films are still moving: Noa's Place and Unmasked Mental Health. Long days of access, quiet interviews and edits that refuse to rush. Placeholder copy for the process, the partners, and where each film sits today.",
      },
    ],
  },
  {
    id: "trusted-by-agencies",
    label: "04",
    era: "2024–2025",
    title: "trusted by agencies",
    tone: "spring",
    summary: "Agency commissions",
    sections: [
      {
        title: "trusted by agencies",
        image: "/images/journey/trusted-by-agencies.png",
        body: "Other production companies started calling. I produced video content for Salford University, The Electoral Commission and Mappin & Webb, commissioned through large Manchester agencies McCann, Carucell and ThunderHawk.",
      },
      {
        title: "Making a mark in manchester",
        image: "/images/journey/making-a-mark-in-manchester.png",
        body: "Manchester became a second home for the work: agency floors, university halls and retail spaces that needed something sharper than stock. Placeholder copy for the relationships that opened those doors and the films that followed.",
      },
    ],
  },
  {
    id: "across-the-north",
    label: "05",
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
        title: "working on the craft",
        image: "/images/journey/working-on-the-craft.jpg",
        body: "Every brief is another chance to tighten the frame: lighting, pacing, sound and the stillness between cuts. Placeholder copy for the drills, the short films and the jobs that keep the craft sharp across the North.",
      },
    ],
  },
  {
    id: "dean-clough-studio",
    label: "06",
    era: "now",
    title: "finally, a studio",
    tone: "midnight",
    summary: "Dean Clough, Halifax",
    sections: [
      {
        title: "finally, a studio",
        image: "/images/journey/dean-clough-studio.jpeg",
        body: "I now have a small studio at Dean Clough, a place to shoot, edit and produce videos, short films and documentaries. From here I work with businesses across the North to make video content that feels magical, not generic.",
      },
      {
        title: "the present day",
        image: null,
        body: "Dean Clough is home base now: clients through the door, edits on the timeline, and a calendar that spans Halifax to Manchester. Placeholder copy for how a typical week looks and who the work is for.",
      },
      {
        title: "working with charities",
        image: "/images/journey/working-with-charities.jpg",
        imagePosition: "center top",
        imageShiftY: "10%",
        body: "Current slate in motion: commercial films, documentary chapters and short-form pieces still finding their final cut. Placeholder copy for titles, partners and release windows. Swap this when you're ready.",
      },
    ],
  },
];
