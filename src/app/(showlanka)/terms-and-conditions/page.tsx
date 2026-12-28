import type { Metadata } from "next";
import { termsPage } from "@/components/sites/showlanka/content/pages";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/terms-and-conditions");

export default function TermsPage() {
  return (
    <>
      <SubPageHero page="terms" hero={termsPage.hero} />
      <section className="flex subpage-content">
        <div className="container">
          <Editable id="terms.title" className="sub-page-title border-after" />
          <article>
            <Editable id="terms.note" className="source-note" />
            <Editable id="terms.body" className="terms-text" />
          </article>
        </div>
      </section>
    </>
  );
}
