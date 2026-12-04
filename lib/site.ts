function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (!configured) return "https://www.josiah.video";
  return configured.replace(/\/$/, "");
}

export const site = {
  name: "Josiah Murray",
  title: "Josiah Murray | Videographer West Yorkshire",
  description:
    "Videographer and Director of Photography based in West Yorkshire. Available across Halifax, Bradford, Leeds and Calderdale.",
  url: resolveSiteUrl(),
  email: "hello@josiahmurray.co.uk",
  instagram: "https://www.instagram.com/josiahmurray.prod/",
  instagramHandle: "@josiahmurray.prod",
  role: "Videographer & Director of Photography",
  locations: [
    "West Yorkshire",
    "Halifax",
    "Bradford",
    "Leeds",
    "Calderdale",
  ] as const,
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: site.role,
      email: site.email,
      url: site.url,
      image: `${site.url}/images/portrait.png`,
      address: {
        "@type": "PostalAddress",
        addressRegion: "West Yorkshire",
        addressCountry: "GB",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#business`,
      name: `${site.name} | Videographer`,
      logo: `${site.url}/brand/android-chrome-512x512.png`,
      image: `${site.url}/images/portrait.png`,
      url: site.url,
      email: site.email,
      description: site.description,
      areaServed: site.locations.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
      address: {
        "@type": "PostalAddress",
        addressRegion: "West Yorkshire",
        addressCountry: "GB",
      },
      founder: { "@id": `${site.url}/#person` },
    },
  ],
};
