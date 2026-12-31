// Every piece of page text that can be changed in the admin's "Page content" section, with its
// built-in HTML. Pages render a block with <Editable id="…" />; edits are stored by block id in
// the Supabase table page_content, so an id must not change once it is live.
import { newsHero } from "./news";
import {
  aboutPage,
  bonanzaPage,
  contactPage,
  faqPage,
  guides,
  gurusPage,
  storiesPage,
  team,
  teamIntro,
  termsPage,
  toursPage,
  type Hero,
} from "./pages";
import { toursByLength, toursByStyle, toursFaq } from "./tours-guide";
import { heroWords, packages } from "../data";

/**
 * text:   one heading or paragraph; the admin picks the tag (H1–H4 or P)
 * inline: a few words inside a fixed element (no tag to pick)
 * rich:   any number of headings, paragraphs, lists, images and tables
 */
export type BlockKind = "text" | "inline" | "rich";
export type ContentBlock = { id: string; label: string; kind: BlockKind; html: string };
export type ContentPage = { id: string; label: string; /** Page to open from the admin */ path: string; blocks: ContentBlock[] };

export const TEXT_TAGS = ["h1", "h2", "h3", "h4", "p"] as const;
export type TextTag = (typeof TEXT_TAGS)[number];

/** Splits a "text" block such as "<h2>Our <em>story</em></h2>" into its tag and inner HTML. */
export function splitTextBlock(html: string): { tag: TextTag; inner: string } | null {
  const m = html.trim().match(/^<(h[1-4]|p)>([\s\S]*)<\/\1>$/);
  if (!m || /<\/?(h[1-6]|p)\b/.test(m[2])) return null;
  return { tag: m[1] as TextTag, inner: m[2] };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const el = (tag: TextTag | "li" | "strong", s: string) => `<${tag}>${esc(s)}</${tag}>`;
const mail = (address: string) => `<a href="mailto:${address}">${address}</a>`;

/** `value` is plain text; use `html` for text that already contains markup. */
const text = (id: string, label: string, tag: TextTag, value: string): ContentBlock => ({ id, label, kind: "text", html: el(tag, value) });
const html = (id: string, label: string, kind: BlockKind, value: string): ContentBlock => ({ id, label, kind, html: value });
const inline = (id: string, label: string, value: string) => html(id, label, "inline", esc(value));
const heroText = (page: string, hero: Hero): ContentBlock[] => [
  ...(hero.title ? [text(`${page}.hero.title`, "Header: title", "h1", hero.title)] : []),
  ...(hero.subtitle ? [text(`${page}.hero.subtitle`, "Header: subtitle", "h2", hero.subtitle)] : []),
];
const points = (list: { title: string; text: string }[]) =>
  `<ol>${list.map((p) => `<li>${el("strong", p.title)}${esc(p.text)}</li>`).join("")}</ol>`;

/** Guides have no other unique field: two share a name, so the photo's file name is the key. */
export const guideKey = (g: { image: string }) => g.image.replace(/^.*\//, "").replace(/\.\w+$/, "");
export const teamKey = guideKey;

export const contentPages: ContentPage[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    blocks: [
      inline("home.hero.prefix", "Header: main title (H1)", "Your Local Tour Operator in Sri Lanka Since 2002"),
      ...heroWords.map((w, i) => inline(`home.hero.word${i + 1}`, `Header: rotating title ${i + 1}`, w)),
      text(
        "home.hero.subtitle",
        "Header: subtitle",
        "p",
        "Custom Sri Lanka holiday packages with expert local guides — beaches, wildlife, culture & adventure in one unforgettable trip.",
      ),
      text("home.intro.kicker", "Introduction: small heading", "p", "Explore Sri Lanka"),
      text("home.intro.title", "Introduction: heading", "h2", "A Local Sri Lanka Tour Operator, Run by Its Founder"),
      html(
        "home.intro.body",
        "Introduction: text",
        "rich",
        '<p>Show Lanka Tours is a local tour operator based in Minuwangoda, near Colombo airport. Janaka Wanniarachchi founded the company in 2002 after working as a tourist driver at the airport, and he still coordinates tours with our small team. <a href="/about">Read our story</a>.</p>' +
          '<p>We run private, family and small-group tours, from a 4-day trip to Sigiriya, Kandy and Colombo to a 27-day tour of the whole island. On a private tour you travel with your own chauffeur guide, who meets you at the airport and stays with you until the final drop-off. See all our <a href="/sri-lanka-tours">Sri Lanka tour packages</a>.</p>' +
          '<p>Booking locally means you deal directly with the people who plan your route, reserve your hotels and support you during the trip. Still comparing companies? Our guide explains <a href="/how-to-choose-a-sri-lanka-tour-operator">how to choose a Sri Lanka tour operator</a>.</p>',
      ),
      text("home.packages.kicker", "Tour packages: small heading", "p", "Your Gateway to Authentic Sri Lankan Adventures"),
      text("home.packages.title", "Tour packages: heading", "h2", "Tour Packages"),
      ...packages.map((p) => text(`home.packages.${p.query}`, `Tour packages: ${p.title}`, "h3", p.title)),
      text("home.why.kicker", "Why us: small heading", "p", "Why travel with Show Lanka?"),
      text("home.why.title", "Why us: heading", "h2", "Explore Sri Lanka Like a Local"),
      text("home.why.service.title", "Why us: card 1 title", "h3", "Excellent Customer Service"),
      text(
        "home.why.service.text",
        "Why us: card 1 text",
        "p",
        "Heartfelt hospitality is our promise. Discover Sri Lanka with warmth and care, supported by our attentive and friendly team.",
      ),
      text("home.why.rate.title", "Why us: card 2 title", "h3", "Best Rate Guaranteed"),
      text(
        "home.why.rate.text",
        "Why us: card 2 text",
        "p",
        "Unlock extraordinary experiences at unbeatable rates with our exceptional services. Explore Sri Lanka with confidence, knowing you’re getting the best value for your adventure!",
      ),
      text("home.why.guide.title", "Why us: card 3 title", "h3", "Your Trusted Local Guide"),
      text(
        "home.why.guide.text",
        "Why us: card 3 text",
        "p",
        "Discover hidden gems and immerse yourself in authentic experiences led by passionate locals. Let us tailor your journey for an unforgettable adventure in Sri Lanka!",
      ),
      text("home.month.kicker", "Tour of the month: small heading", "p", "Discover Unforgettable Adventures"),
      text("home.month.title", "Tour of the month: heading", "h2", "Tour of the month"),
      text(
        "home.month.text",
        "Tour of the month: text",
        "p",
        "This month, we invite you to embark on an unforgettable journey with history, culture, and natural beauty intertwine to create an experience like no other",
      ),
      text("home.reviews.kicker", "Reviews: small heading", "p", "Traveler Tales"),
      text("home.reviews.title", "Reviews: heading", "h2", "Inspiring Stories from Around the Globe"),
      text("home.reviews.video", "Reviews: video heading", "h4", "Visual Chronicles: Narratives of Adventure in Motion"),
    ],
  },
  {
    id: "tours",
    label: "Sri Lanka tours",
    path: "/sri-lanka-tours",
    blocks: [
      ...heroText("tours", toursPage.hero),
      text("tours.title", "Heading", "h2", toursPage.heading),
      html("tours.intro", "Introduction", "rich", el("p", toursPage.intro)),
      text("tours.length.title", "Below the list: tours by length, heading", "h2", "Sri Lanka Tour Packages by Trip Length"),
      html("tours.length.body", "Below the list: tours by length", "rich", toursByLength),
      text("tours.style.title", "Below the list: tours by style, heading", "h2", "Choose by Travel Style"),
      html("tours.style.body", "Below the list: tours by style", "rich", toursByStyle),
      text("tours.faq.title", "Below the list: questions, heading", "h2", "Tour Package Questions"),
      html("tours.faq.body", "Below the list: questions and answers", "rich", toursFaq),
      text("tours.similar.kicker", "Every tour page: similar tours, small heading", "p", "Are you interested our above package?"),
      text("tours.similar.title", "Every tour page: similar tours, heading", "h2", "Similar Tour Packages"),
    ],
  },
  {
    id: "about",
    label: "About",
    path: "/about",
    blocks: [
      ...heroText("about", aboutPage.hero),
      text("about.title", "Heading", "h2", aboutPage.heading),
      html(
        "about.intro",
        "Introduction",
        "rich",
        el("p", aboutPage.intro) +
          '<p>Comparing companies? Read our guide on <a href="/how-to-choose-a-sri-lanka-tour-operator">how to choose a Sri Lanka tour operator</a>.</p>',
      ),
      text("about.story.heading", "Our story: heading", "h2", "Our Story"),
      text("about.story.title", "Our story: title", "h3", aboutPage.story.title),
      html("about.story.body", "Our story: text", "rich", aboutPage.story.paragraphs.map((p) => el("p", p)).join("")),
      text("about.vision.kicker", "Our vision: small heading", "p", "Expanding Horizons with Unique Adventures"),
      text("about.vision.title", "Our vision: heading", "h2", "Our Vision for the Future"),
      ...aboutPage.vision.flatMap((v, i) => [
        text(`about.vision.${v.icon}.title`, `Our vision: card ${i + 1} title`, "h3", v.title),
        html(
          `about.vision.${v.icon}.text`,
          `Our vision: card ${i + 1} text`,
          "text",
          `<p>${esc(v.text)}${"email" in v && v.email ? ` ${mail(v.email)}.` : ""}</p>`,
        ),
      ]),
      text("about.b2b.kicker", "B2B: small heading", "p", "Building Lasting Partnerships for Success"),
      text("about.b2b.title", "B2B: heading", "h2", "B2B Business"),
      html("about.b2b.text", "B2B: text", "rich", `<p>${esc(aboutPage.b2b.text)} ${mail(aboutPage.b2b.email)}</p>`),
    ],
  },
  {
    id: "team",
    label: "Team (About + Travel gurus)",
    path: "/about#our-team",
    blocks: [
      text("team.kicker", "Small heading", "p", "Meet the Faces Behind the Magic"),
      text("team.title", "Heading", "h2", "The Team That Drives Us"),
      html("team.intro", "Introduction", "rich", el("p", teamIntro)),
      ...team.flatMap((m) => [
        text(`team.${teamKey(m)}.name`, `${m.name}: name`, "h3", m.name),
        text(`team.${teamKey(m)}.role`, `${m.name}: role`, "p", m.role),
      ]),
    ],
  },
  {
    id: "gurus",
    label: "Meet your travel gurus",
    path: "/meet-your-travel-gurus",
    blocks: [
      ...heroText("gurus", gurusPage.hero),
      text("gurus.title", "Heading", "h2", gurusPage.heading),
      html(
        "gurus.intro",
        "Introduction and support team",
        "rich",
        el("p", gurusPage.intro) + el("h3", gurusPage.support.title) + el("p", gurusPage.support.text) + points(gurusPage.support.points),
      ),
      text("gurus.guides.kicker", "Guides: small heading", "p", "Bringing the Best of Sri Lanka to Life"),
      text("gurus.guides.title", "Guides: heading", "h2", gurusPage.guidesTitle),
      html("gurus.guides.intro", "Guides: text", "rich", el("p", gurusPage.guidesIntro) + el("h4", gurusPage.guidesWhyTitle) + points(gurusPage.guidesWhy)),
      ...guides.flatMap((g, i) => [
        text(`gurus.guide.${guideKey(g)}.name`, `Guide ${i + 1}, ${g.name}: name`, "h3", g.name),
        html(
          `gurus.guide.${guideKey(g)}.facts`,
          `Guide ${i + 1}, ${g.name}: details`,
          "rich",
          `<ul>${[
            ["Type of Occupation", "Chauffeur Guide"],
            ["Languages", g.languages],
            ["Years of Experience", g.years],
            ["Type of Vehicle", g.vehicle],
            ["Number of Seats", g.seats],
          ]
            .map(([k, v]) => `<li>${el("strong", k)}: ${esc(v)}</li>`)
            .join("")}</ul>`,
        ),
      ]),
    ],
  },
  {
    id: "stories",
    label: "Real traveler stories",
    path: "/real-traveler-stories",
    blocks: [
      ...heroText("stories", storiesPage.hero),
      text("stories.title", "Heading", "h1", storiesPage.heading),
      html("stories.intro", "Introduction", "rich", el("p", storiesPage.intro)),
      text("stories.videos.title", "Videos: heading", "h2", storiesPage.videosTitle),
    ],
  },
  {
    id: "news",
    label: "News & offers",
    path: "/news-offers",
    blocks: [...heroText("news", newsHero), text("news.title", "Heading", "h2", "Sri Lanka Travel News & Updates")],
  },
  {
    id: "bonanza",
    label: "Tour deals",
    path: "/sri-lanka-tour-deals",
    blocks: [
      ...heroText("bonanza", bonanzaPage.hero),
      text("bonanza.title", "Heading", "h1", bonanzaPage.heading),
      html("bonanza.intro", "Introduction", "rich", el("p", bonanzaPage.intro)),
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    path: "/faqs",
    blocks: [
      ...heroText("faqs", faqPage.hero),
      text("faqs.title", "Heading", "h1", "FAQs"),
      text("faqs.subtitle", "Second heading", "h2", "Frequently Asked Questions"),
      html("faqs.body", "Questions and answers", "rich", faqPage.faqs.map((f) => el("h4", f.q) + el("p", f.a)).join("")),
    ],
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    blocks: [
      ...heroText("contact", contactPage.hero),
      text("contact.title", "Heading", "h2", contactPage.heading),
      text("contact.address.label", "Address: label", "p", "address"),
      html(
        "contact.address",
        "Address",
        "text",
        "<p>Show Lanka Tours, <br />21, 1/6, Nelu Gardens,<br />Yatiyana, <br />Minuwangoda 11550</p>",
      ),
      text("contact.phone.label", "Phone: label", "p", "phone"),
      html("contact.phone", "Phone numbers", "text", "<p>+94 779 144 664<br />+94 112 281 729</p>"),
      text("contact.email.label", "Email: label", "p", "email"),
      html("contact.email", "Email address", "inline", mail("showlankatours@gmail.com")),
    ],
  },
  {
    id: "terms",
    label: "Terms and conditions",
    path: "/terms-and-conditions",
    blocks: [
      ...heroText("terms", termsPage.hero),
      text("terms.title", "Heading", "h1", "Terms and conditions"),
      html(
        "terms.note",
        "Note above the terms",
        "text",
        `<p>${esc(termsPage.note)} <a href="/terms-and-conditions">Read the full terms</a>.</p>`,
      ),
      html(
        "terms.body",
        "Terms",
        "rich",
        termsPage.sections
          .map(
            (s) =>
              el("h3", s.title) +
              `<p>${s.items.map((item, i) => (s.items.length > 1 ? `<strong>${String.fromCharCode(65 + i)}. </strong>` : "") + esc(item)).join("<br />")}</p>`,
          )
          .join(""),
      ),
    ],
  },
  {
    id: "thankyou",
    label: "Thank you (after an enquiry)",
    path: "/thank-you",
    blocks: [
      text("thankyou.title", "Heading", "h1", "Thank you!"),
      text("thankyou.lead", "Message", "p", "Your enquiry has been received. Our team will be in touch with you shortly."),
      text("thankyou.review.title", "Step 1: title", "h2", "We review your enquiry"),
      text("thankyou.review.text", "Step 1: text", "p", "Our local travel team reads every request personally."),
      text("thankyou.contact.title", "Step 2: title", "h2", "We reach out to you"),
      text("thankyou.contact.text", "Step 2: text", "p", "Expect a reply by email or phone, usually within 24 hours."),
      text("thankyou.tailor.title", "Step 3: title", "h2", "We tailor your trip"),
      text("thankyou.tailor.text", "Step 3: text", "p", "Together we shape an itinerary that fits your dates and budget."),
      text("thankyou.sooner", "Contact: heading", "p", "Need to reach us sooner?"),
    ],
  },
  {
    id: "footer",
    label: "Footer (every page)",
    path: "/#footer",
    blocks: [
      html("footer.address", "Address", "text", "<p>No. 21 - 6/1,<br />Nelu Gardens,<br />Yatiyana, Minuwangoda,<br />Sri Lanka.</p>"),
      inline("footer.phone1", "Phone 1", "+94 779 144 664"),
      inline("footer.phone2", "Phone 2", "+94 112 281 729"),
      html("footer.email", "Email address", "inline", mail("showlankatours@gmail.com")),
      text("footer.copyright", "Copyright line", "p", "© Showlanka tours 2026"),
    ],
  },
];

const byId = new Map(contentPages.flatMap((p) => p.blocks).map((b) => [b.id, b]));

export const findBlock = (id: string) => byId.get(id);
