import type { Metadata } from "next";
import { aboutPage } from "@/components/sites/showlanka/content/pages";
import { HandshakeIcon, HikingIcon, SmileIcon } from "@/components/sites/showlanka/icons";
import { upload } from "@/components/sites/showlanka/site-link";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { TeamSection } from "@/components/sites/showlanka/team-cards";
import { pageMetadata } from "@/lib/server/seo";
import { BgImage } from "@/components/sites/showlanka/media";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/about");

const visionIcons = {
  handshake: { icon: <HandshakeIcon />, className: "" },
  hiking: { icon: <HikingIcon />, className: "green" },
  smile: { icon: <SmileIcon />, className: "yellow-icon" },
};

export default function AboutPage() {
  const { story } = aboutPage;
  return (
    <>
      <SubPageHero page="about" hero={aboutPage.hero} />
      <section className="flex subpage-content">
        <div className="container">
          <Editable id="about.title" className="sub-page-title border-after" />
          <Editable id="about.intro" />
        </div>
      </section>
      <section className="story-container">
        <div className="container">
          <Editable id="about.story.heading" className="section-title" />
          <article className="col-12 twothirdcol-container">
            <div className="row twocol-inner flex flex-1">
              <BgImage className="col-lg-4 col-12 bg-image-container" label={story.title} url={upload(story.image)} />
              <div className="col-lg-8 col-12 text-content">
                <Editable id="about.story.title" />
                <Editable id="about.story.body" />
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="about-vision">
        <div className="container">
          <Editable id="about.vision.kicker" className="uppercase-subtitle border-after" />
          <Editable id="about.vision.title" className="section-title" />
          <div className="row bordered-posts">
            {aboutPage.vision.map((v) => (
              <article key={v.title} className="col-lg-4 col-12 threecol-container">
                <div className="row threecol-inner flex flex-1">
                  <div className="col-12 text-content">
                    <Editable id={`about.vision.${v.icon}.title`} />
                    <span className={`icon-line ${visionIcons[v.icon].className}`}>{visionIcons[v.icon].icon}</span>
                    <Editable id={`about.vision.${v.icon}.text`} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TeamSection id="our-team" />
      <section className="b2b-container" id="b2b-business">
        <div className="container">
          <article className="fullpage-container">
            <div className="flex flex-col text-content">
              <Editable id="about.b2b.kicker" className="uppercase-subtitle border-after" />
              <Editable id="about.b2b.title" className="section-title" />
              <Editable id="about.b2b.text" />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
