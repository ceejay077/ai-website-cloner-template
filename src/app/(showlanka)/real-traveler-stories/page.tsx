import type { Metadata } from "next";
import { storiesPage } from "@/components/sites/showlanka/content/pages";
import { Editable } from "@/components/sites/showlanka/editable";
import { SubPageHero } from "@/components/sites/showlanka/sub-page-hero";
import { VideoCard } from "@/components/sites/showlanka/video-card";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/real-traveler-stories");

export default function StoriesPage() {
  return (
    <>
      <SubPageHero page="stories" hero={storiesPage.hero} />
      <section className="flex subpage-content video-review-page">
        <div className="container">
          <Editable id="stories.title" className="sub-page-title border-after" />
          <Editable id="stories.intro" />
        </div>
      </section>
      <section className="review-section review-page" id="review-section">
        <div className="container-fluid">
          <Editable id="stories.videos.title" className="section-title" />
          <div className="row">
            {storiesPage.videos.map((v, i) => (
              <VideoCard key={i} {...v} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
