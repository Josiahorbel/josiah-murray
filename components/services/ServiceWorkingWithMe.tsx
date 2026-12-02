import { Reveal } from "@/lib/motion";

const points = [
  {
    title: "Story first",
    body: "Placeholder copy. We start with what the film needs to say, then build the shoot, cut and delivery around that.",
  },
  {
    title: "Making sure you're comfortable",
    body: "Placeholder copy. Calm direction on set, clear briefs, and space to ask questions before the camera rolls.",
  },
  {
    title: "Quality matters",
    body: "Placeholder copy. Clean frames, considered light and a finish that still looks intentional weeks after delivery.",
  },
] as const;

export function ServiceWorkingWithMe() {
  return (
    <Reveal as="section" className="service-working">
      <h2>Working with me</h2>
      <div className="service-working-layout">
        <div className="service-working-media">
          {/* Plain img: next/image optimizer was returning 404/null for this file */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/studio/working-with-me.jpg"
            alt="Josiah Murray working at a desk in the studio"
          />
        </div>
        <ol className="service-working-points">
          {points.map((point, index) => (
            <li key={point.title}>
              <span className="service-working-index">0{index + 1}</span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
