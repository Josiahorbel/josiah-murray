import { type LocationPage } from "./types";

export const leeds: LocationPage = {
  slug: "leeds",
  name: "Leeds",
  areaType: "City",
  meta: {
    title: "Leeds Videographer for Corporate Video",
    description:
      "Looking for a videographer in Leeds? I plan, film and edit corporate and brand videos for businesses, startups and marketing teams across the city.",
  },
  hero: {
    kicker: "video production for leeds businesses",
    title: "brand videographer in ",
    highlight: "leeds",
    role: "Commercial videographer & editor",
    availability: "taking bookings, ",
    availabilityLink: "grab a slot",
    aboutLink: "my background",
    primary: { action: "contact" },
    secondary: { action: "availability" },
  },
  order: [
    "reviews",
    "services",
    "projects",
    "faq",
    "infoOne",
    "about",
    "whoFor",
    "highlights",
    "infoTwo",
    "booking",
    "dop",
    "blog",
    "serviceCards",
  ],
  services: {
    label: "Pick a service for your brief",
    initial: "full-service-videography",
  },
  reviews: {
    title: "what my clients say about the work",
    lead: "Luke Harlow",
    cta: { buttons: [{}], align: "start" },
  },
  projects: {
    title: "corporate and brand films i've shot",
    picks: [
      {
        slug: "natwest",
        blurb:
          "A promotional film for the NatWest Accelerator, with members talking about their businesses.",
      },
      {
        slug: "brand-partners",
        blurb:
          "A recruitment brand film for Brand Partners, shot as DoP and shared widely on LinkedIn.",
      },
      {
        slug: "bpm-sfx",
        blurb:
          "Around sixty product videos for the BPM SFX website and social channels.",
      },
    ],
    cta: { buttons: [{ tone: "yellow" }], align: "center" },
  },
  about: {
    title: "the videographer behind your brief",
    paragraphs: [
      "**I make video for businesses that want a clear plan, a calm shoot day and a film they can put to work.**",
      "Over more than four years in the industry I've been an owner-operator, run a production company and freelanced as a videographer, photographer and documentary filmmaker. Clients along the way include **NatWest**, **the Electoral Commission**, **Salford University** and **UKREiiF**, alongside plenty of local charities. My studio is at Dean Clough in Halifax, and Leeds is one of the places I regularly travel to for shoots.",
    ],
    servicesLabel: "browse services",
    cta: { action: "contact" },
  },
  faq: {
    title: "questions about filming in leeds",
    items: [
      {
        question: "Do you travel to Leeds for shoots?",
        answer:
          "Yes. I'm based in Halifax and shoot in Leeds regularly. Whether your team is in the city centre, Holbeck, Leeds Dock, Headingley or Chapel Allerton, I can bring my own camera, lighting and audio kit to you.",
      },
      {
        question: "How much experience do you have with business video?",
        answer:
          "I've worked in the industry for just over four years as a DoP and videographer. That includes corporate work for the NatWest Accelerator, product films for BPM SFX and agency commissions through ThunderHawk and OneWord Productions.",
      },
      {
        question: "What kinds of video can you make for my company?",
        answer:
          "Brand films, commercials, talking-head interviews, product videos, event coverage and training media are all part of what I do. If you already have footage, I can also handle the video editing on its own.",
      },
      {
        question: "Can you work with our marketing team or agency?",
        answer:
          "Absolutely. I've worked directly with marketing leads and joined agency shoots as a DoP. We agree the goals, the number of videos and the scope up front, then I organise the shoot around your team.",
      },
      {
        question: "How much does a corporate video in Leeds cost?",
        answer:
          "Every brief is quoted on its own. The number of shoot days, whether we need extra crew, the equipment and the list of deliverables all shape the figure. Share what you're planning and I'll come back with a straightforward quote you can take to your team.",
      },
      {
        question: "How far ahead should we book?",
        answer:
          "A couple of weeks' notice usually works, though I sometimes have a gap sooner. If your video is tied to a launch or campaign, tell me that date early and I'll do my best to plan around it.",
      },
    ],
    cta: {
      buttons: [{}, { action: "availability" }],
      align: "start",
    },
  },
  highlights: {
    title: "more campaigns, events and brand stories",
    picks: [
      {
        slug: "agency-commissions",
        blurb:
          "Social campaigns shot for ThunderHawk, from a photo ID push to a Mappin & Webb film.",
      },
      {
        slug: "dr-tamers-patient-ball",
        blurb:
          "An event summary film and five short social posts from Dr Tamer's Patient Ball in Manchester.",
      },
      {
        slug: "salford-business-school",
        blurb:
          "An educational film for Salford Business School, shown on campus and at promotional events.",
      },
      {
        slug: "the-mayfield-trust",
        blurb:
          "Onboarding videos, a charity summary and an awareness film for The Mayfield Trust.",
      },
      {
        slug: "unmasked-mental-health",
        blurb:
          "A counselling charity's website video, backed by four short clips for social media.",
      },
    ],
    galleryTitle: "Browse the full portfolio",
    galleryLabel: "open gallery",
    cta: { buttons: [{}], align: "center" },
  },
  infoOne: {
    title: "corporate and brand films for leeds firms",
    paragraphs: [
      "A good corporate video starts with knowing what it has to do. Before any filming happens, we sit down and pin down your goal, who needs to see it and how many videos you want at the end. From there I put a plan together and organise the shoot with you.",
      "On the day I come over from Halifax with my own kit and film at your premises, whether that's an office in Leeds city centre or a workspace around Holbeck or Leeds Dock. Interviews, b-roll of your team at work and a few carefully lit shots give the edit plenty to draw on.",
      "Most people I film aren't actors, so I keep things relaxed and make sure everyone knows what's coming. You can see how my [full service videography](/services/full-service-videography) runs from brief to delivery.",
    ],
    image: {
      src: "/images/thumbnails/natwest/03.png",
      alt: "Smiling guest wearing a lanyard at a busy NatWest networking event",
      position: "35% center",
    },
    imageSide: "right",
    tone: "white",
    cta: {
      buttons: [{}, { action: "book", tone: "purple" }],
      align: "start",
    },
  },
  infoTwo: {
    title: "one shoot, content for every channel",
    paragraphs: [
      "Marketing teams rarely need just one video. When we plan the shoot, I ask where everything will end up, so the footage can cover a main film for your website and shorter cuts for social media. For Unmasked Mental Health, that meant one website film and four short social posts.",
      "Back at my Dean Clough studio in Halifax, I cut the story together, add music and effects, and finish with colour grading. On full service projects you'll see a first draft and a second draft before the final cut, which gives your team room to feed back.",
      "Already sitting on footage from an event or an in-house shoot? Send me the rushes and a brief, and I'll take care of the [video editing](/services/video-editing) from there.",
    ],
    image: {
      src: "/images/services/working_on_cplour_grading_and_editing_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
      alt: "Josiah Murray in a cap and white headphones concentrating on an edit beside a studio window",
      position: "center 30%",
    },
    imageSide: "left",
    tone: "paper",
    cta: { buttons: [{}], align: "start" },
  },
  whoFor: {
    title: "who i work with in leeds",
    lede: "Here's how each service fits the kind of project you might have in mind.",
    panels: [
      {
        service: "full-service-videography",
        headline: "Companies and startups that need a finished brand video",
        body: "I handle the planning, filming and editing, so you have one person to deal with from start to finish. It suits founders and marketing teams who want a polished film without managing a production themselves.",
        image: {
          src: "/images/journey/trusted-by-agencies.png",
          alt: "Three campaign frames showing giant photo ID reminder notes on buildings and oversized diamonds outside a jeweller",
          position: "center",
        },
        ctaLabel: "plan a brand video",
      },
      {
        service: "video-editing",
        headline: "Marketing teams with footage waiting to be cut",
        body: "Send over your rushes and tell me what you need, and I'll come back with realistic options and a timeline. I can shape that footage into social cuts or a longer piece, graded and ready to post.",
        image: {
          src: "/images/services/video-editing/edit-timeline.webp",
          alt: "Video editing timeline with subtitles, audio tracks and a NatWest Accelerator interview in the preview window",
          position: "center",
        },
        ctaLabel: "see editing options",
      },
      {
        service: "short-films-documentaries",
        headline: "Organisations with a deeper story to tell",
        body: "Some stories deserve more time than a promo can give them. As a documentary filmmaker and DoP, I stay with the people involved and carry the film through to the final grade.",
        image: {
          src: "/images/journey/documentaries.jpg",
          alt: "Interview setup with a seated subject, a camera on a tripod and lighting stands in an industrial-style space",
          position: "center",
        },
        ctaLabel: "documentary work",
      },
    ],
    cta: { buttons: [{}], align: "center" },
  },
  dop: {
    title: "cinematography stills",
    subtitle: "Screenshots from commercial and documentary shoots I've lit as DoP.",
    previews: [
      {
        src: "/images/dop/07.webp",
        alt: "Close-up of a man holding a lit torch in a dark room with a blue light behind him",
      },
      {
        src: "/images/dop/18.webp",
        alt: "Close-up of a bearded man in glasses looking down in a dimly lit room",
      },
      {
        src: "/images/dop/33.webp",
        alt: "Close-up of a smiling young man with curly hair looking straight into the camera",
      },
    ],
    moreLabel: "view the full set",
    cta: { action: "contact" },
  },
  blog: {
    title: "video advice from my blog",
    chipLabel: "all articles",
    bookLabel: "start a brief",
    readLabel: "read the article",
    askLabel: "ask about video",
    cta: { buttons: [{}], align: "start" },
  },
  serviceCards: {
    title: "choose the right service for your brief",
    descriptions: {
      "full-service-videography":
        "Corporate and brand films handled end to end, from the first brief through to final delivery.",
      "video-editing":
        "Send over your rushes and I'll turn them into polished edits for your website and socials.",
      "short-films-documentaries":
        "Documentary-style storytelling that gives your brand or organisation a more human voice.",
    },
    linkLabel: "find out more",
    contact: {
      title: "have a brief?",
      description:
        "Tell me what your team is planning and I'll point you towards the best option.",
    },
  },
  booking: {
    title: "let's discuss your brief",
    body: "Tell me what your Leeds business needs filmed and we'll go over the scope, rates and timing together.",
    note: "I'll reply to your enquiry within 24 hours.",
    cta: { buttons: [{ tone: "yellow" }], align: "start" },
  },
};
