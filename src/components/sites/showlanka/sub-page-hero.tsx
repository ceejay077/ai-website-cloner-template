import type { Hero } from "./content/pages";
import { Editable } from "./editable";
import { SiteImg } from "./media";
import { upload } from "./site-link";

/** Full-width sub-page header image, optionally with the overlay title block. `page` is the content page id. */
export function SubPageHero({ page, hero }: { page: string; hero: Hero }) {
  return (
    <section className="flex carousel-content sub-page">
      <SiteImg src={upload(hero.image)} alt={hero.alt} fetchPriority="high" />
      {hero.title && (
        <>
          <div className="sub-page-hero-overlay" />
          <div className="sub-page-hero-content">
            <Editable id={`${page}.hero.title`} className="sub-page-hero-title" />
            {hero.subtitle && <Editable id={`${page}.hero.subtitle`} className="sub-page-hero-subtitle" />}
          </div>
        </>
      )}
    </section>
  );
}
