function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (!configured) return "https://www.josiah.video";
  return configured.replace(/\/$/, "");
}

export const site = {
  name: "Josiah Murray",
  title: "Josiah Murray | Videographer Halifax",
  description:
    "Videographer and Director of Photography based in Halifax, West Yorkshire. Available across Bradford, Leeds, Calderdale and Manchester.",
  url: resolveSiteUrl(),
  email: "hello@josiahmurray.co.uk",
  instagram: "https://www.instagram.com/josiahmurray.prod/",
  instagramHandle: "@josiahmurray.prod",
  linkedin: "https://www.linkedin.com/in/josiahmurray/",
  role: "Videographer & Director of Photography",
  schemaImage: "/images/portrait-schema.jpg",
  defaultOgImage: "/images/og-default.jpg",
  locations: [
    "West Yorkshire",
    "Halifax",
    "Bradford",
    "Leeds",
    "Calderdale",
    "Manchester",
  ] as const,
  areaServed: [
    "Halifax",
    "Bradford",
    "Leeds",
    "Calderdale",
    "Manchester",
  ] as const,
};

const sameAs = [site.instagram, site.linkedin];

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Halifax",
  addressRegion: "West Yorkshire",
  addressCountry: "GB",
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
      image: `${site.url}${site.schemaImage}`,
      sameAs,
      address: postalAddress,
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${site.url}/#business`,
      name: `${site.name} | Videographer`,
      logo: `${site.url}/brand/android-chrome-512x512.png`,
      image: `${site.url}${site.schemaImage}`,
      url: site.url,
      email: site.email,
      description: site.description,
      sameAs,
      areaServed: site.areaServed.map((name) => ({
        "@type": "City",
        name,
      })),
      address: postalAddress,
      founder: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "en-GB",
      publisher: { "@id": `${site.url}/#person` },
      about: { "@id": `${site.url}/#business` },
    },
  ],
};
