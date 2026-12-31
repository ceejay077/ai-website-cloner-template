import { heroWords } from "./data";
import { Editable } from "./editable";
import { HeroSection } from "./hero-section";
import { HomeIntro, PackagesSection, WhySection } from "./home-sections";
import { TravelAgencyJsonLd } from "./json-ld";
import { ReviewSection } from "./review-section";
import { TourOfTheMonth } from "./tour-of-the-month";
import { getTourRadarSummary } from "./tourradar";

export async function ShowlankaHome() {
  const tourRadar = await getTourRadarSummary();
  return (
    <>
      <TravelAgencyJsonLd />
      <HeroSection
        tourRadar={tourRadar}
        heading={<Editable id="home.hero.prefix" />}
        words={heroWords.map((w, i) => (
          <Editable key={w} id={`home.hero.word${i + 1}`} />
        ))}
        subtitle={<Editable id="home.hero.subtitle" className="hero-subtitle" />}
      />
      <HomeIntro />
      <PackagesSection />
      <WhySection />
      <TourOfTheMonth>
        <Editable id="home.month.kicker" className="uppercase-subtitle border-after" />
        <Editable id="home.month.title" className="section-title" />
        <Editable id="home.month.text" />
      </TourOfTheMonth>
      <ReviewSection
        tourRadar={tourRadar}
        heading={
          <>
            <Editable id="home.reviews.kicker" className="uppercase-subtitle border-after" />
            <Editable id="home.reviews.title" className="section-title" />
          </>
        }
        videoHeading={<Editable id="home.reviews.video" />}
      />
    </>
  );
}
