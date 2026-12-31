import { contentPages } from "./content/blocks";
import type { Hero } from "./content/pages";
import { Editable } from "./editable";
import { BreadcrumbJsonLd } from "./json-ld";
import { SiteImg } from "./media";
import { heroSrcSet, upload } from "./site-link";

/** Full-width sub-page header image, optionally with the overlay title block. `page` is the content page id. */
export function SubPageHero({ page, hero }: { page: string; hero: Hero }) {
  const info = contentPages.find((p) => p.id === page);
  return (
    <section className="flex carousel-content sub-page">
      {info && <BreadcrumbJsonLd trail={[{ name: info.label, path: info.path }]} />}
      <SiteImg
        src={upload(hero.image)}
        srcSet={heroSrcSet(upload(hero.image), 1920)}
        sizes="(max-width: 991px) 100vw, max(100vw, 140vh)"
        alt={hero.alt}
        fetchPriority="high"
      />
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
