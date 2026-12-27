import { type LocationPage } from "./types";

export const westYorkshire: LocationPage = {
  slug: "west-yorkshire",
  name: "West Yorkshire",
  areaType: "AdministrativeArea",
  meta: {
    title: "West Yorkshire Videographer for Hire",
    description:
      "Hire a West Yorkshire videographer for charity films, brand videos and corporate video in Bradford, Calderdale, Kirklees, Wakefield and Leeds.",
  },
  hero: {
    kicker: "filming right across the county",
    title: "videographer for ",
    highlight: "west yorkshire",
    role: "Videographer for the whole county",
    availability: "booking now, ",
    availabilityLink: "pick a slot",
    aboutLink: "read my story",
    primary: { action: "contact" },
    secondary: { action: "book" },
  },
  order: [
    "reviews",
    "services",
    "about",
    "projects",
    "infoOne",
    "whoFor",
    "dop",
    "highlights",
    "infoTwo",
    "faq",
    "blog",
    "booking",
    "serviceCards",
  ],
  services: {
    label: "Video services for the region",
    initial: "full-service-videography",
  },
  reviews: {
    title: "what local clients say about working with me",
    lead: "Matthew Larkin",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  projects: {
    title: "films for charities and organisations",
    picks: [
      {
        slug: "the-mayfield-trust",
        blurb:
          "Onboarding films for each home and hub, plus a charity summary for The Mayfield Trust.",
      },
      {
        slug: "unmasked-mental-health",
        blurb:
          "A website film that helps people feel more at ease about booking counselling.",
      },
      {
        slug: "natwest",
        blurb:
          "Member interviews and a summary film for the NatWest Accelerator startup programme.",
      },
    ],
    cta: { buttons: [{ action: "contact" }], align: "center" },
  },
  about: {
    title: "a videographer rooted in west yorkshire",
    paragraphs: [
      "**I'm Josiah, and I make films for the charities, organisations and businesses that keep this county going.**",
      "Over more than four years I've worked as a freelance videographer, a production company owner and a documentary filmmaker. My clients include **NatWest**, **the Electoral Commission**, **Salford University**, **UKREiiF** and a good number of local charities. From my studio at Dean Clough in Halifax, I head out to Bradford, Leeds, Huddersfield, Wakefield and the towns in between.",
    ],
    servicesLabel: "what i offer",
    cta: { action: "contact", tone: "purple" },
  },
  faq: {
    title: "before you hire me",
    items: [
      {
        question: "Which parts of West Yorkshire can you film in?",
        answer:
          "I can travel anywhere in the county, including Bradford, Calderdale, Kirklees, Wakefield and Leeds. Halifax, Bradford, Leeds and the rest of Calderdale are where I film most often. If you're in Huddersfield, Dewsbury, Keighley or one of the smaller towns, just tell me where you are and we'll plan the day around it.",
      },
      {
        question: "How long have you been filming in West Yorkshire?",
        answer:
          "A little over four years now. My first projects were for local charities while I studied at film school, and The Mayfield Trust was one of my earliest clients. I still work with them today, alongside businesses and agencies across the North.",
      },
      {
        question: "What kinds of video do you make?",
        answer:
          "Most of my work is charity films, brand videos, corporate video, interviews, events, training content and documentaries. Some clients need one film for their website, while others want a main piece with a few short social cuts alongside it. We'll agree what you need before anything gets filmed.",
      },
      {
        question: "What does a videographer in West Yorkshire cost?",
        answer:
          "I price each project around what you actually need. Filming time, crew, equipment and the number of finished videos all play a part. If you have a budget in mind, let me know and we can talk about what's realistic.",
      },
      {
        question: "When could we get started?",
        answer:
          "Usually within a couple of weeks, and occasionally sooner. My busier weeks fill up quickly, so drop me a line when your plans start to take shape and I'll share my next available dates.",
      },
      {
        question: "Can you film our staff if they've never been on camera?",
        answer:
          "Yes, and that's a big part of what I do with charities and organisations. I keep the shoot relaxed and give people time to settle before we record anything. I've filmed with people of all ages and backgrounds, so nobody needs to be a natural presenter.",
      },
    ],
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  highlights: {
    title: "more work from around the north",
    picks: [
      {
        slug: "noas-place",
        blurb:
          "Long-running charity films in Calderdale, with a feature documentary now in production.",
      },
      {
        slug: "brand-partners",
        blurb:
          "DoP on a recruitment brand film made with OneWord Productions for LinkedIn and socials.",
      },
      {
        slug: "matts-train-stop",
        blurb:
          "A look at life as a model railway trader, made for Matt's YouTube channel.",
      },
      {
        slug: "agency-commissions",
        blurb:
          "Campaign shoots where I worked as DoP, producer and director for agency clients.",
      },
      {
        slug: "dr-tamers-patient-ball",
        blurb:
          "A celebration of patients' journeys, captured at an evening ball on Deansgate.",
      },
    ],
    galleryTitle: "See everything I've made",
    galleryLabel: "visit gallery",
    cta: { buttons: [{ action: "contact" }], align: "center" },
  },
  infoOne: {
    title: "filming across the county's towns and cities",
    paragraphs: [
      "West Yorkshire is a patchwork of cities, market towns and valley villages, and I like that each one feels a bit different on camera. A shoot in Leeds might mean an office or a city centre venue, while one in Hebden Bridge or Brighouse could be a workshop, a community space or someone's home.",
      "My kit lives at my Dean Clough studio in Halifax, and I have a production van to bring the cameras, lighting and sound to you. Before the day, we talk through your goals, the locations and how many videos you need. Then I put a plan together and organise the shoot with you.",
      "Whether you're in Bradford, Huddersfield, Wakefield or somewhere in between, my [full service videography](/services/full-service-videography) covers everything from that first chat to the final cut.",
    ],
    image: {
      src: "/images/journey/across-the-north.jpg",
      alt: "Black and white photo of Josiah Murray adjusting a cinema camera mounted on a slider in a dark studio",
      position: "center 65%",
    },
    imageSide: "right",
    tone: "paper",
    cta: { buttons: [{ action: "contact" }, { action: "availability" }], align: "start" },
  },
  infoTwo: {
    title: "interview-led films for charities, organisations and businesses",
    paragraphs: [
      "For a lot of charities, organisations and businesses, the strongest thing you can put on screen is the people doing the work. I build many of these films around interviews, then weave in footage of the space and the day to day so viewers can picture themselves there.",
      "On the day I set up the lights and camera, then take time to make sure everyone feels comfortable. I'm after honest answers in people's own words. Back in the studio, I shape those interviews into a story and share drafts with you before the final cut.",
      "You can see this approach in my work with [The Mayfield Trust](/gallery/the-mayfield-trust), a local charity I've filmed for over several years.",
    ],
    image: {
      src: "/images/studio/mayfield-bts-interview.jpg",
      alt: "Behind the scenes of an interview with a woman in a pink jumper, seated in a lounge in front of a camera and a softbox light",
    },
    imageSide: "left",
    tone: "white",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
  whoFor: {
    title: "video services for west yorkshire teams",
    lede: "Some teams want me to handle the whole thing, and others just need a hand with one part of it.",
    panels: [
      {
        service: "full-service-videography",
        headline: "Organisations that want one person to run the whole film",
        body: "I plan the shoot with you, film on location and take care of the edit. It's a good fit for a brand video, a charity film or a corporate video where you'd rather not manage several suppliers.",
        image: {
          src: "/images/about/todmorden.jpg",
          alt: "Josiah Murray operating a cinema camera and watching the shot on its monitor",
          position: "center 30%",
        },
        ctaLabel: "how filming works",
      },
      {
        service: "video-editing",
        headline: "Organisations that have already recorded their footage",
        body: "Send me your rushes and a brief, and I'll come back with a plan for the video editing. I cut, colour grade and deliver anything from short social clips to longer films.",
        image: {
          src: "/images/services/video-editing/working-on-video-editing.webp",
          alt: "Josiah Murray wearing headphones and a cap while editing at a desk in his studio",
          position: "center 30%",
        },
        ctaLabel: "get footage edited",
      },
      {
        service: "short-films-documentaries",
        headline: "People with a longer story that needs time and care",
        body: "As a documentary filmmaker and DoP, I stay with a project from the first day of filming through to the grade. Right now I'm working on documentaries for Noa's Place and Unmasked Mental Health.",
        image: {
          src: "/images/services/shortfilmdoc/image00018.jpeg",
          alt: "Josiah Murray in a hoodie and cap setting up a camera on a tripod in front of floral curtains",
          position: "center 50%",
        },
        ctaLabel: "films and documentaries",
      },
    ],
    cta: { buttons: [{ action: "contact" }, { action: "book", tone: "yellow" }], align: "center" },
  },
  dop: {
    title: "a look at my cinematography",
    subtitle: "Stills taken from the films and interviews I've shot as DoP.",
    previews: [
      {
        src: "/images/dop/09.webp",
        alt: "Dimly lit close-up of electronic equipment and cables inside a case, with warm orange light behind",
      },
      {
        src: "/images/dop/27.webp",
        alt: "Man holding a marker to his chin in front of a whiteboard reading business strategy",
      },
      {
        src: "/images/dop/41.webp",
        alt: "Black and white photograph pinned to a board and crossed by red string",
      },
    ],
    moreLabel: "browse stills",
    cta: { action: "contact" },
  },
  blog: {
    title: "stories from my recent work",
    chipLabel: "more stories",
    bookLabel: "arrange a call",
    readLabel: "keep reading",
    askLabel: "ask me something",
    cta: { buttons: [{ action: "contact" }], align: "center" },
  },
  serviceCards: {
    title: "what would you like to make?",
    descriptions: {
      "full-service-videography":
        "I'll come to you with my kit and look after the whole project, from planning to the final cut.",
      "video-editing":
        "Got footage waiting to be used? I'll shape it into a clear, well-paced film.",
      "short-films-documentaries":
        "Longer, more personal films that take the time to tell a story properly.",
    },
    linkLabel: "view service",
    contact: {
      title: "let's talk",
      description:
        "If you're still figuring out what you need, get in touch and we can chat it through.",
    },
  },
  booking: {
    title: "let's plan your film",
    body: "Tell me what you're hoping to make and where in West Yorkshire you are, and we'll talk it through.",
    note: "I aim to get back to everyone within 24 hours.",
    cta: { buttons: [{ action: "contact" }], align: "start" },
  },
};
