import { ASSETS, packages } from "./data";
import { CertificateIcon, HeartIcon, ShieldIcon } from "./icons";
import { Editable } from "./editable";
import { LoadAnimate } from "./load-animate";
import { BgImage } from "./media";
import { blockText } from "@/lib/server/page-content";

export function HomeIntro() {
  return (
    <section className="home-content">
      <div className="container">
        <div className="row">
          <LoadAnimate className="col-12 home-text-content">
            <article className="flex-1 home-container h-100">
              <div className="text-content flex-fill">
                <div className="title-wrapper">
                  <Editable id="home.intro.kicker" className="uppercase-subtitle" />
                  <Editable id="home.intro.title" />
                </div>
                <Editable id="home.intro.body" />
              </div>
            </article>
          </LoadAnimate>
        </div>
      </div>
    </section>
  );
}

export async function PackagesSection() {
  const titles = await Promise.all(packages.map((p) => blockText(`home.packages.${p.query}`)));
  return (
    <section className="packages-section">
      <div className="container-fluid">
        <Editable id="home.packages.kicker" className="uppercase-subtitle border-after" />
        <Editable id="home.packages.title" className="section-title" />
        <div className="row main-package-list-container">
          {packages.map((pack, i) => (
            <article key={pack.query} className="col-lg-4 col-12 mainpack-container">
              <div className="row inner-container flex flex-1">
                <BgImage className="col-12 bg-image-container" label={pack.title} url={`${ASSETS}/packages/${pack.image}`}>
                  <span />
                </BgImage>
                <div className="col-12 text-content">
                  <Editable id={`home.packages.${pack.query}`} />
                  <a target="_blank" rel="noopener" className="post-readmore-link" href={`/sri-lanka-tours?${pack.query}`}>
                    Read More<span className="sr-only"> about {titles[i] || pack.title}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { key: "service", icon: <HeartIcon />, iconClass: "red-icon" },
  { key: "rate", icon: <CertificateIcon />, iconClass: "yellow-icon" },
  { key: "guide", icon: <ShieldIcon />, iconClass: "", quote: true },
];

export function WhySection() {
  return (
    <section className="why-showlanka">
      <div className="container">
        <Editable id="home.why.kicker" className="uppercase-subtitle border-after" />
        <Editable id="home.why.title" className="section-title" />
        <div className="row bordered-posts">
          {reasons.map((reason) => (
            <article key={reason.key} className="col-lg-4 col-12 threecol-container">
              <div className="row threecol-inner flex flex-1">
                <div className="col-12 text-content">
                  <Editable id={`home.why.${reason.key}.title`} />
                  {/* The source keeps an empty quote block in this card, which adds 1rem. */}
                  {reason.quote && <blockquote />}
                  <span className={`icon-line ${reason.iconClass}`}>{reason.icon}</span>
                  <Editable id={`home.why.${reason.key}.text`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
