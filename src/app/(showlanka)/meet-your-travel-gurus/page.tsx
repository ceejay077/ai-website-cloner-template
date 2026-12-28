import type { Metadata } from "next";
import { guideKey } from "@/components/sites/showlanka/content/blocks";
import { guides, gurusPage } from "@/components/sites/showlanka/content/pages";
import { upload } from "@/components/sites/showlanka/site-link";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { TeamSection } from "@/components/sites/showlanka/team-cards";
import { pageMetadata } from "@/lib/server/seo";
import { BgImage } from "@/components/sites/showlanka/media";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/meet-your-travel-gurus");

export default function GurusPage() {
  return (
    <>
      <SubPageHero page="gurus" hero={gurusPage.hero} />
      <section className="flex subpage-content" id="ground-support">
        <div className="container">
          <Editable id="gurus.title" className="sub-page-title border-after" />
          <Editable id="gurus.intro" />
        </div>
      </section>
      <section className="our-guides" id="our-guides">
        <div className="container">
          <Editable id="gurus.guides.kicker" className="uppercase-subtitle border-after" />
          <Editable id="gurus.guides.title" className="section-title" />
          <Editable id="gurus.guides.intro" />
          <div className="row bordered-posts">
            {guides.map((g) => (
              <article key={g.image} className="col-lg-4 col-12 threecol-container">
                <div className="row threecol-inner flex flex-1">
                  <BgImage className="col-12 bg-image-container" label={g.name} url={upload(g.image)} />
                  <div className="col-12 text-content">
                    <Editable id={`gurus.guide.${guideKey(g)}.name`} />
                    <Editable id={`gurus.guide.${guideKey(g)}.facts`} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TeamSection className="our-team" />
    </>
  );
}
