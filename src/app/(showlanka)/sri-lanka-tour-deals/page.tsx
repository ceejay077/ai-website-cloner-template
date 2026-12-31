import type { Metadata } from "next";
import { BonanzaCarousel } from "@/components/sites/showlanka/bonanza";
import { bonanzaPage } from "@/components/sites/showlanka/content/pages";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/sri-lanka-tour-deals");

export default function TourDealsPage() {
  return (
    <>
      <SubPageHero page="bonanza" hero={bonanzaPage.hero} />
      <section className="flex package-content">
        <div className="container">
          <Editable id="bonanza.title" className="sub-page-title border-after" />
          <Editable id="bonanza.intro" />
        </div>
      </section>
      <section className="bonanza-list">
        <div className="container">
          <div className="bonanza-content-container">
            <div className="row">
              <div className="col-12 bonanza-list-container page-bonanza">
                <BonanzaCarousel />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
