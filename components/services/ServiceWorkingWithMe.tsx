import { Reveal } from "@/lib/motion";

const points = [
  {
    title: "Story first",
    body: "The story is the most important thing. We can make viewers laugh, cry, feel motivated, or get educated. It sits behind the music, the shots, and the voice lines, and it is the key to pushing your project forward.",
  },
  {
    title: "Making sure you're comfortable",
    body: "Sometimes, in front of the camera and the lights, things can feel a little bit intimidating. But as someone who's worked with people of all age ranges and all backgrounds, one thing remains the same. As long as we keep a positive, fun attitude, you will be completely fine.",
  },
  {
    title: "Quality matters",
    body: "There's a big difference between owning a camera and being able to create cinematic images. I've always had a passion for great cinematography. We'll always push for you to get the best image possible, because presentation is extremely important.",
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
