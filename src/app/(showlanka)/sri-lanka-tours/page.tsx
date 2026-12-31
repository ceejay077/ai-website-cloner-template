import type { Metadata } from "next";
import { Suspense } from "react";
import { BonanzaPopup } from "@/components/sites/showlanka/bonanza";
import { toursPage } from "@/components/sites/showlanka/content/pages";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { ToursList } from "@/components/sites/showlanka/tours-list";
import { getTours } from "@/lib/server/content";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/sri-lanka-tours");

export default async function ToursPage() {
  const tours = await getTours();
  return (
    <>
      <SubPageHero page="tours" hero={toursPage.hero} />
      <section className="flex package-content">
        <div className="container">
          <Editable id="tours.title" className="sub-page-title border-after" />
          <Editable id="tours.intro" />
        </div>
      </section>
      <Suspense>
        <ToursList tours={tours} />
      </Suspense>
      <section className="flex subpage-content">
        <div className="container">
          {["length", "style", "faq"].map((part) => (
            <article key={part}>
              <Editable id={`tours.${part}.title`} className="section-title" />
              <Editable id={`tours.${part}.body`} className="terms-text" />
            </article>
          ))}
        </div>
      </section>
      <BonanzaPopup />
    </>
  );
}
