import { renderArticleHtml } from "@/lib/article-html";
import type { NewsItem } from "./content/types";
import { ArticleJsonLd, BreadcrumbJsonLd } from "./json-ld";
import { upload } from "./site-link";
import { SiteImg } from "./media";

/** Single news post. Shows the rich-text body, or the short summary. */
export function NewsDetail({ item }: { item: NewsItem }) {
  return (
    <article className="post-page-content">
      <ArticleJsonLd item={item} />
      <BreadcrumbJsonLd trail={[{ name: "Travel news", path: "/news-offers" }, { name: item.title, path: `/${item.slug}` }]} />
      {item.hero && (
        <div className="post-image-container">
          <SiteImg src={upload(item.hero)} alt={item.title} className="active" />
        </div>
      )}
      <div className="container">
        <div className="flex flex-col post-single-container">
          <h1 className="header-image-title">{item.title}</h1>
          <p className="published-date">{item.date}</p>
          {item.video && (
            <div className="post-video" id="video-player">
              <iframe
                src={`https://www.youtube.com/embed/${item.video}`}
                title={item.title}
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
          {item.html ? (
            <div className="post-content" dangerouslySetInnerHTML={{ __html: renderArticleHtml(item.html) }} />
          ) : (
            item.summary.map((p, i) =>
              // Older admin-written posts mark sub-headings with a leading "## ".
              p.startsWith("## ") ? <h3 key={i}>{p.slice(3)}</h3> : <p key={i}>{p}</p>,
            )
          )}
        </div>
      </div>
    </article>
  );
}
