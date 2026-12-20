// Per-page metadata helper. Next replaces (not merges) openGraph/twitter from the root layout,
// so each page must carry its own title, url and image or shares/snippets show the homepage's.
const OG_IMAGE = { url: "/brand/og-v3.jpg", width: 1200, height: 630, alt: "Saravana Krishna (Saravan) — Freelance Shopify Developer in India" };

export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Saravan`,
      description,
      url: path,
      siteName: "Saravan.dev",
      images: [OG_IMAGE],
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} | Saravan`, description, images: [OG_IMAGE.url] },
  };
}
