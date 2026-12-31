import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BonanzaPopup } from "@/components/sites/showlanka/bonanza";
import { NewsDetail } from "@/components/sites/showlanka/news-detail";
import { newsSeo, tourSeo } from "@/components/sites/showlanka/content/seo";
import { Editable } from "@/components/sites/showlanka/editable";
import { BreadcrumbJsonLd } from "@/components/sites/showlanka/json-ld";
import { PackageCard } from "@/components/sites/showlanka/subpage-parts";
import { TourDetail } from "@/components/sites/showlanka/tour-detail";
import { renderRichHtml } from "@/lib/article-html";
import { getNewsItem, getTour, getTours } from "@/lib/server/content";
import { pageMetadata } from "@/lib/server/seo";

type Params = { params: Promise<{ slug: string }> };

// Tours and news posts are read per request so ones published in the admin appear at once.

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);
  if (tour) return pageMetadata(`/${slug}`, tourSeo(tour));
  const item = await getNewsItem(slug);
  if (item) return pageMetadata(`/${slug}`, newsSeo(item));
  return {};
}

export default async function SlugPage({ params }: Params) {
  const { slug } = await params;

  const tour = await getTour(slug);
  if (tour) {
    // The source lists every private tour (in listing order) as "similar", including this one.
    const similar = (await getTours()).filter((t) => t.categories.includes("private"));
    return (
      <>
        <BreadcrumbJsonLd trail={[{ name: "Sri Lanka tours", path: "/sri-lanka-tours" }, { name: tour.title, path: `/${tour.slug}` }]} />
        <TourDetail tour={tour} introHtml={tour.intro ? renderRichHtml(tour.intro) : undefined} />
        <section className="packages-list similar-post-container">
          <div className="container-fluid">
            <Editable id="tours.similar.kicker" className="uppercase-subtitle border-after" />
            <Editable id="tours.similar.title" className="section-title" />
            <div className="packages-content-container">
              <div className="row">
                {similar.map((t) => (
                  <PackageCard key={t.slug} tour={t} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <BonanzaPopup />
      </>
    );
  }

  const item = await getNewsItem(slug);
  if (item) return <NewsDetail item={item} />;

  notFound();
}
