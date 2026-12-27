import type { CtaAction, CtaTone } from "@/components/Cta";
import type { Service } from "@/lib/services";

export type LocationSlug = "halifax" | "leeds" | "manchester" | "west-yorkshire";

/** Copy that may contain inline links written as [label](/path) and bold as **text**. */
export type RichCopy = string;

export type CtaSpec = {
  action?: CtaAction;
  tone?: CtaTone;
};

export type CtaGroup = {
  buttons: CtaSpec[];
  align?: "start" | "center";
};

export type LocationSection =
  | "services"
  | "reviews"
  | "projects"
  | "about"
  | "faq"
  | "highlights"
  | "infoOne"
  | "infoTwo"
  | "whoFor"
  | "dop"
  | "blog"
  | "serviceCards"
  | "booking";

export type ProjectPick = {
  slug: string;
  blurb: string;
};

export type LocationImage = {
  src: string;
  alt: string;
  position?: string;
};

export type InfoSectionContent = {
  title: string;
  paragraphs: RichCopy[];
  image: LocationImage;
  imageSide: "left" | "right";
  tone?: "paper" | "white";
  cta: CtaGroup;
};

export type LocationPage = {
  slug: LocationSlug;
  name: string;
  areaType: "City" | "AdministrativeArea";
  meta: {
    title: string;
    description: string;
  };
  hero: {
    kicker: string;
    title: string;
    highlight: string;
    role: string;
    availability: string;
    availabilityLink: string;
    aboutLink: string;
    primary: CtaSpec;
    secondary: CtaSpec;
  };
  order: LocationSection[];
  services: {
    label: string;
    initial?: Service["slug"];
  };
  reviews: {
    title: string;
    lead: "Luke Harlow" | "Matthew Larkin" | "Josh Barnes" | "Teo Lister";
    cta: CtaGroup;
  };
  projects: {
    title: string;
    picks: [ProjectPick, ProjectPick, ProjectPick];
    cta: CtaGroup;
  };
  about: {
    title: string;
    paragraphs: RichCopy[];
    servicesLabel: string;
    photos?: LocationImage[];
    cta: CtaSpec;
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
    cta: CtaGroup;
  };
  highlights: {
    title: string;
    picks: [ProjectPick, ProjectPick, ProjectPick, ProjectPick, ProjectPick];
    galleryTitle: string;
    galleryLabel: string;
    cta: CtaGroup;
  };
  infoOne: InfoSectionContent;
  infoTwo: InfoSectionContent;
  whoFor: {
    title: string;
    lede: string;
    panels: {
      service: Service["slug"];
      label?: string;
      headline: string;
      body: string;
      image: LocationImage;
      ctaLabel: string;
    }[];
    cta: CtaGroup;
  };
  dop: {
    title: string;
    subtitle: string;
    previews: [LocationImage, LocationImage, LocationImage];
    moreLabel: string;
    cta: CtaSpec;
  };
  blog: {
    title: string;
    chipLabel: string;
    bookLabel: string;
    readLabel: string;
    askLabel: string;
    cta: CtaGroup;
  };
  serviceCards: {
    title: string;
    descriptions: Record<Service["slug"], string>;
    linkLabel: string;
    contact: {
      title: string;
      description: string;
    };
  };
  booking: {
    title: string;
    body: string;
    note: string;
    cta: CtaGroup;
  };
};
