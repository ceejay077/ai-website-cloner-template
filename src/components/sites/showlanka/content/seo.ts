// Built-in meta titles and descriptions. The admin's SEO page can override any of them
// per page (stored in Supabase table page_seo); these are used when no override exists.
import { tourIntro } from "../subpage-parts";
import { aboutPage, bonanzaPage, contactPage, faqPage, gurusPage, storiesPage, termsPage, toursPage } from "./pages";
import type { NewsItem, Tour } from "./types";

export type SeoText = { title: string; description: string };

export const STATIC_SEO: ({ path: string; label: string } & SeoText)[] = [
  {
    path: "/",
    label: "Home",
    title: "Tour Operators in Sri Lanka | Show Lanka Tours, Since 2002",
    description:
      "Local Sri Lanka tour operator since 2002. Private, family and small-group tours with your own chauffeur guide. Get a free custom itinerary.",
  },
  { path: "/sri-lanka-tours", label: "Sri Lanka tours", title: toursPage.seoTitle, description: toursPage.description },
  { path: "/about", label: "About", title: aboutPage.seoTitle, description: aboutPage.description },
  { path: "/meet-your-travel-gurus", label: "Meet your travel gurus", title: gurusPage.seoTitle, description: gurusPage.description },
  { path: "/real-traveler-stories", label: "Real traveler stories", title: storiesPage.seoTitle, description: storiesPage.description },
  {
    path: "/news-offers",
    label: "News & offers",
    title:
      "Sri Lanka Travel News and Holiday Offers: Local Insights, Seasonal Ideas and Practical Tips for Your Next Island Adventure | Show Lanka Tours",
    description: "Sri Lanka tourism news and travel updates from Show Lanka Tours.",
  },
  { path: "/sri-lanka-tour-deals", label: "Tour deals", title: bonanzaPage.seoTitle, description: bonanzaPage.description },
  { path: "/faqs", label: "FAQs", title: faqPage.seoTitle, description: faqPage.description },
  { path: "/contact", label: "Contact", title: contactPage.seoTitle, description: contactPage.description },
  { path: "/terms-and-conditions", label: "Terms and conditions", title: termsPage.seoTitle, description: termsPage.description },
  {
    path: "/thank-you",
    label: "Thank you (after an enquiry)",
    title:
      "Thanks for Reaching Out to Show Lanka Tours | We Received Your Sri Lanka Holiday Enquiry and Our Local Team Will Be in Touch to Help Plan Your Trip",
    description: "",
  },
];

export const staticSeo = (path: string): SeoText => {
  const page = STATIC_SEO.find((p) => p.path === path);
  if (!page) throw new Error(`No built-in SEO text for ${path}`);
  return { title: page.title, description: page.description };
};

export const tourSeo = (tour: Tour): SeoText => ({
  title: `${tour.title} in Sri Lanka: Explore the Route, Discover the Highlights and Plan Your Holiday With Local Travel Support | Show Lanka Tours`,
  description: tourIntro(tour),
});

/** Search results cut longer descriptions off. */
const MAX_DESCRIPTION = 155;

/** Shortens text to whole sentences where one fits in a useful length, otherwise to whole words. */
function clip(text: string, max = MAX_DESCRIPTION) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentence = clean.slice(0, max + 1).match(/^.*[.!?](?=\s)/)?.[0];
  if (sentence && sentence.length >= 70) return sentence;
  const words = clean.slice(0, max).replace(/\s+\S*$/, "");
  return `${words.replace(/[\s,;:.–—-]+$/, "")}…`;
}

/** The admin's SEO page can set a shorter title for a long headline, and its own description. */
export const newsSeo = (item: NewsItem): SeoText => ({
  title: `${item.title} | Show Lanka Tours`,
  description: clip(item.seoDescription ?? item.summary.find((p) => !p.startsWith("## ")) ?? ""),
});
