import type { Metadata } from "next";
import { faqPage } from "@/components/sites/showlanka/content/pages";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/faqs");

export default function FaqPage() {
  return (
    <>
      <SubPageHero page="faqs" hero={faqPage.hero} />
      <section className="flex subpage-content">
        <div className="container">
          <Editable id="faqs.title" className="sub-page-title border-after" />
          <Editable id="faqs.subtitle" className="section-title" />
          <article>
            <Editable id="faqs.body" />
          </article>
        </div>
      </section>
    </>
  );
}
