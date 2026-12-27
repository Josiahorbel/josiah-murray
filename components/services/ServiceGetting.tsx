"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Cta, CtaRow } from "@/components/Cta";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

type Stage = {
  id: string;
  label: string;
  summary: string;
  detail: ReactNode[];
  image: string;
  imageAlt: string;
};

const fullServiceStages: Stage[] = [
  {
    id: "pre-production",
    label: "pre-production",
    summary: "We chat about the project and put a plan together.",
    detail: [
      "We'll sit down and have an open chat about your project goals, the story you want to tell, how many videos you're wanting, and what the scope looks like. We'll cover whether you need any locations, plus all the technical and end goal questions that come with it. Then I go away, form a plan, and organise the shoot with you.",
    ],
    image:
      "/images/services/Josiah_murray_working_at_laptop_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
    imageAlt: "Josiah Murray working at a laptop in pre-production",
  },
  {
    id: "video-production",
    label: "video production",
    summary: "We get on location and film with you.",
    detail: [
      "We get onto location and film with you, your talent, and your staff to create something amazing. We work on telling a story through talking heads, b-roll on location, and interesting artistic shots to captivate the viewer. And we make sure everyone on the day is as comfortable and well prepared as possible.",
    ],
    image: "/images/about/gallery-cta-bts.jpg",
    imageAlt: "Video production and cinematography on set",
  },
  {
    id: "editing-delivery",
    label: "editing & delivery",
    summary: "This is where the magic happens.",
    detail: [
      "This is where the magic happens. I go away with all the footage we've collected from the shoot day and stitch it together. I add music, effects, and voice lines, and build the story of your brand, your charity, or your project in the edit suite. Then you'll get draft one, draft two, and the final cut, so you can make sure you're completely happy with the end product, the shots, the vibe, and the overall story.",
    ],
    image: "/images/journey/dean-clough-studio.jpeg",
    imageAlt: "Editing suite and delivery workspace",
  },
];

const shortFilmsStages: Stage[] = [
  {
    id: "set-experience",
    label: "set experience",
    summary:
      "Work with a DoP across university, passion, and commercial agency sets.",
    detail: [
      "Work with the DoP who has worked on a variety of different budget sets, from university projects, passion projects, to commercial agency work in Manchester. I'm happy to provide briefs, support, and equipment to all types of projects.",
    ],
    image: "/images/services/bts/filming-red-commercial.jpg",
    imageAlt:
      "Josiah Murray filming a clothing commercial on a RED cinema camera",
  },
  {
    id: "owner-operator",
    label: "owner operator",
    summary: "I own and operate my own camera system and supporting kit.",
    detail: [
      "I own, operate my own camera system along with C stands, lights, camera sliders, gimbals, colour charts, audio equipment. Most things that you need for the basics of a cinematic short film or documentary.",
    ],
    image: "/images/services/bts/camera-crew-commercial.jpg",
    imageAlt: "Camera crew shooting a commercial on location",
  },
  {
    id: "transport-details",
    label: "transport and details",
    summary:
      "Production van for UK travel, plus clear next steps for brand or passion projects.",
    detail: [
      <>
        With the owned equipment also comes a production van, so it can transport
        anywhere in the UK. For brand documentaries, please book an introduction
        call with me and we can discuss project scope, rates, and end goal. If
        you&apos;re pursuing a passion project, aiming for festival release, please
        contact me via my Instagram{" "}
        <a
          className="service-getting-inline-link"
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          {site.instagramHandle}
        </a>
        .
      </>,
    ],
    image: "/images/services/bts/arri-crane.jpg",
    imageAlt: "Cinematographer moving an ARRI camera on a crane",
  },
];

const videoEditingStages: Stage[] = [
  {
    id: "project-brief",
    label: "project brief",
    summary: "You send the footage and the brief, I come back with a plan.",
    detail: [
      "You send me the footage and a brief of exactly what you want, and I'll come back to you with realistic options, expectations, and a timeline that works for you. We'll go over editing styles, whether you need something casual and fun, or something with more serious graphics, explanations, and space to breathe.",
    ],
    image:
      "/images/services/Josiah_murray_working_at_laptop_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
    imageAlt: "Josiah Murray reviewing a project brief at a laptop",
  },
  {
    id: "editing",
    label: "editing",
    summary: "Your footage is in, and I'm snipping everything together.",
    detail: [
      "Your footage is in, and I'm snipping everything together. In this time, I will send you updates, screenshots, and any extra information that you may need to make decisions on the go.",
    ],
    image:
      "/images/services/working_on_cplour_grading_and_editing_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
    imageAlt:
      "Josiah Murray working on colour grading and editing in Halifax, Calderdale, West Yorkshire",
  },
  {
    id: "delivery",
    label: "delivery",
    summary: "After your swift delivery, you'll have two options.",
    detail: [
      "After your swift delivery, you'll have two options: approval or revisions. With all the editing projects, you will get a certain amount of revisions depending on the project size, and this allows you to get a second variation of your content so you can feel fully confident in what you're posting.",
    ],
    image: "/images/journey/dean-clough-studio.jpeg",
    imageAlt: "Editing suite and delivery workspace",
  },
];

function getStages(slug?: string): Stage[] {
  if (slug === "video-editing") return videoEditingStages;
  if (slug === "short-films-documentaries") return shortFilmsStages;
  return fullServiceStages;
}

type ServiceGettingProps = {
  slug?: string;
};

export function ServiceGetting({ slug }: ServiceGettingProps) {
  const stages = getStages(slug);
  const [active, setActive] = useState(0);
  const current = stages[active];

  return (
    <Reveal as="section" className="service-getting" variant="fade-up">
      <h2>what you&apos;re getting</h2>
      <div className="service-getting-layout">
        <div
          className="service-getting-list"
          role="tablist"
          aria-label="What you're getting"
        >
          {stages.map((stage, index) => {
            const isOpen = index === active;
            return (
              <div
                key={stage.id}
                className={`service-getting-item${isOpen ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  role="tab"
                  id={`getting-tab-${stage.id}`}
                  aria-selected={isOpen}
                  aria-controls={`getting-panel-${stage.id}`}
                  className="service-getting-trigger"
                  onClick={() => setActive(index)}
                >
                  <span className="service-getting-item-head">
                    <span className="service-getting-index">0{index + 1}</span>
                    <span className="service-getting-label">{stage.label}</span>
                  </span>
                  <span className="service-getting-summary">{stage.summary}</span>
                </button>
                <div
                  className="service-getting-detail"
                  id={`getting-panel-${stage.id}`}
                  role="tabpanel"
                  aria-labelledby={`getting-tab-${stage.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen ? true : undefined}
                >
                  <div className="service-getting-detail-inner">
                    {stage.detail.map((paragraph, paragraphIndex) => (
                      <p
                        key={`${stage.id}-p-${paragraphIndex}`}
                        className="service-getting-p"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="service-getting-media" aria-live="polite">
          {stages.map((stage, index) => (
            <div
              key={stage.id}
              className={`service-getting-frame${index === active ? " is-active" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stage.image}
                alt={index === active ? stage.imageAlt : ""}
              />
            </div>
          ))}
          <p className="service-getting-caption">{current.label}</p>
        </div>
      </div>
      <CtaRow>
        <Cta />
        <Cta action="availability" tone="yellow" />
      </CtaRow>
    </Reveal>
  );
}
