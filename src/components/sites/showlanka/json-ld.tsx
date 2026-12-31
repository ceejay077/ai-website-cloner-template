import { siteUrl } from "@/lib/site-url";
import type { NewsItem } from "./content/types";
import { tripadvisorUrl } from "./data";
import { upload } from "./site-link";

// Structured data for search engines. Keep it to facts the page itself shows.

function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const absolute = (url: string) => new URL(url, siteUrl).href;
const agencyId = `${siteUrl}/#agency`;
const agency = { "@type": "TravelAgency", "@id": agencyId, name: "Show Lanka Tours", url: siteUrl };

export function TravelAgencyJsonLd() {
  return (
    <JsonLd
      data={{
        ...agency,
        logo: absolute("/sites/showlanka/images/logo.png"),
        image: absolute("/sites/showlanka/hero/sigiriya-world-heritage.jpg"),
        foundingDate: "2002",
        founder: { "@type": "Person", name: "Janaka Wanniarachchi" },
        telephone: ["+94779144664", "+94112281729"],
        email: "showlankatours@gmail.com",
        // Street and postcode are left out until the exact address is confirmed.
        address: { "@type": "PostalAddress", addressLocality: "Minuwangoda", addressCountry: "LK" },
        sameAs: [
          "https://web.facebook.com/showlankatouroperators/",
          "https://www.youtube.com/@showlanka",
          "https://www.tourradar.com/o/showlanka-tours",
          tripadvisorUrl,
        ],
      }}
    />
  );
}

/** Pages between the homepage and this one, then this one. */
export function BreadcrumbJsonLd({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "" }, ...trail].map((page, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: page.name,
          item: `${siteUrl}${page.path}`,
        })),
      }}
    />
  );
}

export function ArticleJsonLd({ item }: { item: NewsItem }) {
  const published = Date.parse(`${item.date} UTC`);
  const image = item.hero || item.card;
  return (
    <JsonLd
      data={{
        "@type": "Article",
        headline: item.title,
        mainEntityOfPage: `${siteUrl}/${item.slug}`,
        ...(image ? { image: absolute(upload(image)) } : {}),
        ...(published ? { datePublished: new Date(published).toISOString().slice(0, 10) } : {}),
        author: item.author ? { "@type": "Person", name: item.author, url: `${siteUrl}/about` } : agency,
        publisher: agency,
      }}
    />
  );
}
