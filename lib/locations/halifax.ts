import { type LocationPage } from "./types";

export const halifax: LocationPage = {
  slug: "halifax",
  name: "Halifax",
  areaType: "City",
  meta: {
    title: "Videographer in Halifax and Calderdale",
    description:
      "Halifax videographer based at Dean Clough. I film brand videos, charity stories and documentaries for local businesses and groups across Calderdale.",
  },
  hero: {
    kicker: "home base at dean clough",
    title: "videography in ",
    highlight: "halifax",
    role: "Charity & local business films",
    availability: "dates available, ",
    availabilityLink: "say hello",
    aboutLink: "meet your videographer",
    primary: { action: "contact" },
    secondary: { action: "book" },
  },
  order: [
    "services",
    "reviews",
    "about",
    "projects",
    "infoOne",
    "highlights",
    "faq",
    "whoFor",
    "infoTwo",
    "dop",
    "blog",
    "serviceCards",
    "booking",
  ],
  services: {
    label: "Video services in Halifax",
    initial: "full-service-videography",
  },
  reviews: {
    title: "kind words from people i've filmed with",
    lead: "Josh Barnes",
    cta: { buttons: [{}, { action: "book" }], align: "center" },
  },
  projects: {
    title: "films and videography projects close to home",
    picks: [
      {
        slug: "noas-place",
        blurb:
          "A launch video and an ongoing feature documentary for this Calderdale charity.",
      },
      {
        slug: "unmasked-mental-health",
        blurb:
          "A website film and four short posts to help people feel at ease about counselling.",
      },
      {
        slug: "dr-tamers-patient-ball",
        blurb:
          "An evening of celebration filmed for Dr Tamer, with five short clips for social media.",
      },
    ],
    cta: { buttons: [{}], align: "start" },
  },
  about: {
    title: "a filmmaker based directly in halifax",
    paragraphs: [
      "**Halifax is my home base, and I really enjoy making films for the people around me.**",
      "I've spent over four years behind the camera, working freelance and as a documentary filmmaker. Along the way I've filmed for **NatWest**, **the Electoral Commission**, **Salford University** and **UKREiiF**, alongside plenty of local charities. That same care goes into every project I take on here in Calderdale.",
    ],
    servicesLabel: "see my services",
    photos: [
      {
        src: "/images/journey/josiah_murray_videographer_present_day_halifax_west_yorkshire.jpg",
        alt: "Josiah Murray at his desk with a microphone in Halifax",
        position: "50% 30%",
      },
      {
        src: "/images/journey/starting-out.jpg",
        alt: "Josiah Murray operating a cinema camera on a tripod",
        position: "center 30%",
      },
      {
        src: "/images/services/Josiah_murray_working_at_laptop_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
        alt: "Josiah Murray working on a laptop beside a window",
        position: "35% center",
      },
      {
        src: "/images/studio/working-with-me.jpg",
        alt: "Josiah Murray editing with headphones on in the studio",
        position: "65% center",
      },
    ],
    cta: { action: "availability", tone: "yellow" },
  },
  faq: {
    title: "questions from around halifax",
    items: [
      {
        question: "Do you film outside Halifax town centre?",
        answer:
          "Yes. I cover the whole of Calderdale, so Sowerby Bridge, Hebden Bridge, Todmorden, Brighouse and Elland are all easy for me to get to. I have a production van for my kit, which makes travelling up and down the valley straightforward.",
      },
      {
        question: "Where is your studio?",
        answer:
          "My studio is at Dean Clough in Halifax. It's where I keep my equipment and where I do my editing, sound design and colour grading. When it's time to film, I come out to you on location.",
      },
      {
        question: "How much experience do you have as a videographer?",
        answer:
          "I've been doing this for a little over four years. I began by volunteering with charities and assisting on shoots in West Yorkshire while I was at film school. Since then I've worked as a DoP and videographer on commercial, charity and documentary projects.",
      },
      {
        question: "What sort of videos can you make for us?",
        answer:
          "I make brand videos, commercials, charity films, documentaries, interviews and event or training content. Some people need one short film for their website and others want a whole series. Tell me what you have in mind and we'll work out the right scope together.",
      },
      {
        question: "How do you price a video project?",
        answer:
          "The price comes down to how long we film, how many people are on the crew, the kit involved and what you need delivered. A half day of interviews is a very different job from a commercial across several locations. Once we've had an introduction chat, I'll put together a clear quote for your brief.",
      },
      {
        question: "When could we get filming?",
        answer:
          "I can often start within a couple of weeks, and sometimes earlier if a space comes up. Busy periods do book out, so it's worth getting in touch as soon as you know you need something. Send me a message and I'll let you know the next date I have free.",
      },
    ],
    cta: { buttons: [{}], align: "center" },
  },
  highlights: {
    title: "a few more projects i've filmed",
    picks: [
      {
        slug: "matts-train-stop",
        blurb:
          "Behind the scenes YouTube films following a model railway trader at toy fairs.",
      },
      {
        slug: "bpm-sfx",
        blurb:
          "Around sixty product videos showing event effects machines in action.",
      },
      {
        slug: "agency-commissions",
        blurb:
          "DoP work for Manchester agencies, including photo ID social films and Mappin & Webb.",
      },
      {
        slug: "salford-business-school",
        blurb:
          "An educational film about a LEGO session helping children think about their futures.",
      },
      {
        slug: "natwest",
        blurb:
          "A promotional film and member interviews for the NatWest Accelerator programme.",
      },
    ],
    galleryTitle: "Have a look at the rest",
    galleryLabel: "browse my work",
    cta: { buttons: [{}], align: "start" },
  },
  infoOne: {
    title: "videographer based in dean clough, halifax",
    paragraphs: [
      "Having a videographer nearby makes the whole process feel easier. I work out of a small studio at Dean Clough in Halifax, where my cameras and lights live and where every edit comes together.",
      "We start with a relaxed chat about what you want the film to do and who it's for. From there I plan the shoot, then come to your premises with my own kit. On the day I keep things calm and friendly, so your team can settle in front of the camera.",
      "Back at the studio I cut the footage, add music and grade the colour. You'll see two drafts before the final cut. You can read more about my [full service videography](/services/full-service-videography).",
    ],
    image: {
      src: "/images/journey/dean-clough-studio.jpeg",
      alt: "Dean Clough studio with an editing monitor, shelves of camera kit and a large softbox light",
      position: "center 60%",
    },
    imageSide: "left",
    tone: "paper",
    cta: { buttons: [{}], align: "start" },
  },
  infoTwo: {
    title: "charity and community films in calderdale",
    paragraphs: [
      "Charity work is where I started. I volunteered with local organisations during film school, and community stories are still a big part of what I do.",
      "I've been filming with [Noa's Place](/gallery/noas-place) since the charity began. Their launch video played a part in 2,000 families signing up before they had a space of their own, and we're now making a feature documentary together. I've also been working with [Unmasked Mental Health](/gallery/unmasked-mental-health) for the past year.",
      "If you run a charity or community group in Calderdale, I'll take time to understand the people you support. I keep shoots relaxed and let the story lead. That might mean a short film for your website, or a longer piece that follows your work over time.",
    ],
    image: {
      src: "/images/journey/working-with-charities.jpg",
      alt: "Josiah Murray holding a camera beside a woman in front of the Unmasked Mental Health logo",
      position: "center 25%",
    },
    imageSide: "right",
    tone: "white",
    cta: { buttons: [{}], align: "start" },
  },
  whoFor: {
    title: "who i make videos for in halifax",
    lede: "If one of these sounds like you, a good video could be the push you've been looking for.",
    panels: [
      {
        service: "full-service-videography",
        label: "Businesses",
        headline: "Businesses ready to thrive and make a social media push",
        body: "You've built something good in Halifax and you want more people to know about it. I'll make videos that show what you do and why customers choose you, with shorter cuts you can keep posting across your social channels.",
        image: {
          src: "/images/journey/fitness_commercial_BTS_photo_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
          alt: "Camera operator filming a woman in gym wear on a slider during a fitness commercial shoot",
        },
        ctaLabel: "grow with video",
      },
      {
        service: "short-films-documentaries",
        label: "Charities",
        headline: "Charities who want to capture their story",
        body: "The work you do deserves to be seen by the people who can support it. I take the time to get to know your team and your community, then turn that into an honest film that helps others understand your cause and want to be part of it.",
        image: {
          src: "/images/journey/4_Noasplace_documentary_still__Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
          alt: "A child's hand reaching towards a glowing star in purple light, from the Noa's Place documentary",
          position: "center 35%",
        },
        ctaLabel: "tell your story",
      },
      {
        service: "full-service-videography",
        label: "Founders",
        headline: "Ambitious founders looking for a new way to grow",
        body: "When you're building a company, people need to see the idea and the person behind it. I'll help you find the story that makes your business stand out and turn it into a film you can use to win over customers, partners and investors.",
        image: {
          src: "/images/thumbnails/natwest/01.png",
          alt: "Two women talking at the NatWest Accelerator startup programme",
        },
        ctaLabel: "plan your next film",
      },
    ],
    cta: { buttons: [{}], align: "center" },
  },
  dop: {
    title: "frames from my DoP work",
    subtitle: "A few stills that show how I like to light and frame a scene.",
    previews: [
      {
        src: "/images/dop/02.webp",
        alt: "Two hoodies hanging on a rail in front of orange smoke and light",
      },
      {
        src: "/images/dop/11.webp",
        alt: "A hand reaching into an open briefcase holding a small digital timer",
      },
      {
        src: "/images/dop/24.webp",
        alt: "Close up of legs in dark leggings and white socks in a warmly lit studio",
      },
    ],
    moreLabel: "see more frames",
    cta: { action: "contact", tone: "purple" },
  },
  blog: {
    title: "notes from the studio",
    chipLabel: "visit the blog",
    bookLabel: "book a chat",
    readLabel: "read this one",
    askLabel: "ask me anything",
    cta: { buttons: [{}], align: "start" },
  },
  serviceCards: {
    title: "how i can help you in halifax",
    descriptions: {
      "full-service-videography":
        "I plan, film and edit your video from start to finish, so you only have one person to deal with.",
      "video-editing":
        "Already have footage? I'll cut and grade it into a finished film or a set of social clips.",
      "short-films-documentaries":
        "Honest, story-led films for charities, communities and anyone with something worth sharing.",
    },
    linkLabel: "take a look",
    contact: {
      title: "got an idea?",
      description:
        "Not sure which service fits? Drop me a message and we'll work it out together.",
    },
  },
  booking: {
    title: "let's have a chat",
    body: "Tell me a bit about your project and we'll talk through ideas, dates and what it might cost.",
    note: "You'll hear back from me within 24 hours.",
    cta: { buttons: [{ tone: "yellow" }], align: "start" },
  },
};
