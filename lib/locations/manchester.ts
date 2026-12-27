import { type LocationPage } from "./types";

export const manchester: LocationPage = {
  slug: "manchester",
  name: "Manchester",
  areaType: "City",
  meta: {
    title: "Commercial Videographer in Manchester",
    description:
      "Need a videographer in Manchester? I shoot brand videos, events and agency campaigns, with cameras, lighting, a drone and crew available for your shoot.",
  },
  hero: {
    kicker: "commercial and agency production",
    title: "videographer in ",
    highlight: "manchester",
    role: "Commercial filmmaker & DoP",
    availability: "got a shoot coming, ",
    availabilityLink: "pick a date",
    aboutLink: "more about me",
    primary: { action: "contact" },
    secondary: { action: "availability" },
  },
  order: [
    "services",
    "reviews",
    "projects",
    "infoOne",
    "about",
    "highlights",
    "dop",
    "infoTwo",
    "whoFor",
    "faq",
    "booking",
    "blog",
    "serviceCards",
  ],
  services: {
    label: "Production options in Manchester",
    initial: "full-service-videography",
  },
  reviews: {
    title: "what directors and clients say",
    lead: "Teo Lister",
    cta: { buttons: [{ action: "contact" }], align: "center" },
  },
  projects: {
    title: "shoots across manchester and salford",
    picks: [
      {
        slug: "dr-tamers-patient-ball",
        blurb:
          "An event film from the Deansgate Hotel, delivered with five short form social posts.",
      },
      {
        slug: "salford-business-school",
        blurb:
          "An educational film on LEGO and child development, commissioned by OneWord Productions.",
      },
      {
        slug: "agency-commissions",
        blurb:
          "Agency DoP work through ThunderHawk, from photo ID social campaigns to Mappin & Webb.",
      },
    ],
    cta: { buttons: [{ action: "contact" }, { action: "book", tone: "purple" }], align: "start" },
  },
  about: {
    title: "the filmmaker behind the camera",
    paragraphs: [
      "**I'm Josiah, a commercial videographer and DoP who loves a busy Manchester shoot day.**",
      "For more than four years I've been filming for brands, agencies and charities. Clients I've worked with include **NatWest**, **the Electoral Commission**, **Salford University** and **UKREiiF**. I started out assisting on local shoots, helped build a production company during film school, and now run things from my studio at Dean Clough in Halifax.",
    ],
    servicesLabel: "production options",
    cta: { action: "contact" },
  },
  faq: {
    title: "manchester shoot faqs",
    items: [
      {
        question: "Which parts of Manchester can you film in?",
        answer:
          "I'm happy to travel across the city, whether your shoot is in Manchester city centre, the Northern Quarter, Ancoats, Salford or MediaCityUK. My studio is at Dean Clough in Halifax, and I bring the kit over in my production van. I've already filmed at places like the Deansgate Hotel, Space Studios and ABC Buildings.",
      },
      {
        question: "How much experience do you have with commercial work?",
        answer:
          "I've been in the industry for just over four years. I began by assisting on shoots in West Yorkshire and set up a production company with two other filmmakers in 2023. Since then I've worked on agency campaigns, brand films and events around Manchester.",
      },
      {
        question: "What kinds of video projects can you take on?",
        answer:
          "Brand videos, corporate videos, product films, events, talking heads and documentary pieces are all part of my work. I can handle the whole production or step in as your DoP. If you've already got footage, I also offer video editing.",
      },
      {
        question: "Can you bring cameras, lighting and crew?",
        answer:
          "Yes, cameras, lighting, a drone and crew can all be included in your Manchester shoot. I own my camera system along with lights, C stands, sliders, gimbals and audio kit. We'll work out what the brief actually needs before the day.",
      },
      {
        question: "What will a Manchester production cost?",
        answer:
          "That depends on the scale of the job. Joining an agency as DoP for a day is priced differently from running a full production with crew and finished edits. Send over the details and I'll give you a clear figure for it.",
      },
      {
        question: "Can you fit in a Manchester shoot at short notice?",
        answer:
          "Sometimes. Most projects get going within a couple of weeks, and I'll take on something sooner if my diary has room. For events with a fixed date, the earlier you lock me in the better.",
      },
    ],
    cta: {
      buttons: [{ action: "contact" }],
      align: "center",
    },
  },
  highlights: {
    title: "product, corporate and story-led work",
    picks: [
      {
        slug: "brand-partners",
        blurb:
          "A recruitment brand film shot as DoP at ABC Buildings in Manchester with OneWord Productions.",
      },
      {
        slug: "bpm-sfx",
        blurb:
          "Around sixty product videos filmed at Space Studios in Manchester for web and social.",
      },
      {
        slug: "natwest",
        blurb:
          "A promotional film for the NatWest Accelerator, shot in Manchester on a RED Epic Dragon.",
      },
      {
        slug: "noas-place",
        blurb:
          "A Calderdale charity launch video that helped bring in 2,000 family sign-ups.",
      },
      {
        slug: "matts-train-stop",
        blurb:
          "YouTube films about trading model trains, which helped the channel pass 1,000 subscribers.",
      },
    ],
    galleryTitle: "More from my shoots",
    galleryLabel: "browse the work",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  infoOne: {
    title: "commercial shoots with kit and crew",
    paragraphs: [
      "When a Manchester brief lands, I start with the plan. We talk through what the film needs to do, how many videos you want and where we'll shoot, then I build the kit list around that. Cameras, lighting, a drone and extra crew can all come along.",
      "My own kit covers the camera system, C stands, Aputure and Amaran lights, sliders, gimbals and audio. For BPM SFX we hired Space Studios and lit around sixty products one by one with specialised LEDs. For NatWest I ran a quick lighting setup and a slider to keep the interviews moving.",
      "Afterwards I take the footage back to my Dean Clough studio and cut it. You'll see two drafts before the final film. Have a look at my [full service videography](/services/full-service-videography) for the whole process.",
    ],
    image: {
      src: "/images/journey/making-a-mark-in-manchester.png",
      alt: "Josiah Murray in an orange cap holding a camera rig in front of a Space 06 studio floor plan",
      position: "center 40%",
    },
    imageSide: "left",
    tone: "white",
    cta: {
      buttons: [{ action: "contact" }, { action: "availability" }],
      align: "start",
    },
  },
  infoTwo: {
    title: "a DoP for manchester agencies",
    paragraphs: [
      "If you're an agency or production company with a director already on board, I can join as your DoP. I'll look after the lighting, the camera and the shot choices, and I'm comfortable on RED, Canon, Blackmagic and Sony systems.",
      "Through ThunderHawk I've shot photo ID campaigns for social media and a Mappin & Webb film on a RED Epic Dragon. With OneWord Productions I worked as DoP on the Brand Partners film at ABC Buildings, where we made every frame count in the space we had.",
      "I like getting stuck into the brief early, and I've helped with producing and finding locations when a job needed it. You can see more of that work in my [agency commissions](/gallery/agency-commissions).",
    ],
    image: {
      src: "/images/services/bts/arri-crane.jpg",
      alt: "Camera operator guiding an ARRI cinema camera on a slider while crew stand nearby in a yellow room",
      position: "center center",
    },
    imageSide: "right",
    tone: "paper",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  whoFor: {
    title: "manchester video services for you",
    lede: "Brands, agencies and storytellers in Manchester all need something a bit different. Here's where I can help.",
    panels: [
      {
        service: "full-service-videography",
        headline: "Manchester brands that want one person running the shoot",
        body: "I plan the shoot with you, film on location and edit the finished piece. It's a good fit for a brand video, a corporate video or an event you want covered from start to finish.",
        image: {
          src: "/images/journey/currently-in-production.png",
          alt: "Hands holding a camera monitor showing a woman exercising in a fitness studio",
          position: "center center",
        },
        ctaLabel: "see full service",
      },
      {
        service: "video-editing",
        headline: "Teams with footage ready for the edit",
        body: "Send over your rushes and a brief, and I'll come back with options and a timeline. I'll keep you posted with updates and screenshots while I cut, grade and deliver.",
        image: {
          src: "/images/services/video-editing/video-editing.webp",
          alt: "A lit studio window at night with two people working inside",
          position: "center center",
        },
        ctaLabel: "explore video editing",
      },
      {
        service: "short-films-documentaries",
        headline: "Filmmakers and organisations with a bigger story",
        body: "As a documentary filmmaker and DoP, I stay with the story from the first shoot day through to the final grade. I've worked on university sets, passion projects and commercial agency jobs.",
        image: {
          src: "/images/services/shortfilmdoc/dsc03971.jpg",
          alt: "Josiah Murray holding a clapperboard on a film set with crew and a camera behind him",
          position: "center 30%",
        },
        ctaLabel: "view films and docs",
      },
    ],
    cta: { buttons: [{ action: "contact" }, { action: "book" }], align: "center" },
  },
  dop: {
    title: "my DoP screen grabs",
    subtitle: "Lighting and composition from sets I've worked on as director of photography.",
    previews: [
      {
        src: "/images/dop/05.webp",
        alt: "Moody close-up of a man lit from one side against a dark background",
      },
      {
        src: "/images/dop/21.webp",
        alt: "Young child in a tan hoodie playing with toys in warm light",
      },
      {
        src: "/images/dop/38.webp",
        alt: "Woman facing the camera with red STOP text projected across her face",
      },
    ],
    moreLabel: "open DoP gallery",
    cta: { action: "contact", tone: "yellow" },
  },
  blog: {
    title: "behind the scenes on the blog",
    chipLabel: "blog home",
    bookLabel: "book a shoot",
    readLabel: "read this post",
    askLabel: "send a question",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  serviceCards: {
    title: "ways we can work together",
    descriptions: {
      "full-service-videography":
        "Commercial video production with the planning, filming and editing all taken care of.",
      "video-editing":
        "Editing and colour grading for footage you've already shot, cut for wherever it will be seen.",
      "short-films-documentaries":
        "Narrative and documentary filmmaking with a DoP who stays close to the story throughout.",
    },
    linkLabel: "explore",
    contact: {
      title: "need a hand?",
      description:
        "Share a few details about your shoot and I'll get back to you with my thoughts.",
    },
  },
  booking: {
    title: "let's plan your shoot",
    body: "Tell me what you're making and when you need it, and we'll sort out the scope, kit and quote.",
    note: "I'll reply to your message within 24 hours.",
    cta: { buttons: [{ action: "contact", tone: "yellow" }], align: "start" },
  },
};
