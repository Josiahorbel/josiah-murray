export const services = [
  {
    slug: "full-service-videography",
    title: "Full service videography",
    summary:
      "From brief to delivery — filming, directing and a finished film your clients can actually use.",
  },
  {
    slug: "video-editing",
    title: "Video editing",
    summary:
      "Cut, grade and deliver from your rushes — social cuts, long-form and everything in between.",
  },
  {
    slug: "short-films-documentaries",
    title: "Short films & Documentaries",
    summary:
      "Narrative and documentary work with a DoP who stays with the story from first roll to final grade.",
  },
] as const;

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug) ?? null;
}
