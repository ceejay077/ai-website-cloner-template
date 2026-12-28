import { teamKey } from "./content/blocks";
import { team } from "./content/pages";
import { Editable } from "./editable";
import { upload } from "./site-link";
import { BgImage } from "./media";

/** "The Team That Drives Us" block shared by /about and /meet-your-travel-gurus. */
export function TeamSection({ id, className }: { id?: string; className?: string }) {
  return (
    <section id={id} className={className}>
      <div className="container">
        <Editable id="team.kicker" className="uppercase-subtitle border-after" />
        <Editable id="team.title" className="section-title" />
        <Editable id="team.intro" />
        <div className="row bordered-posts">
          {team.map((m) => (
            <article key={m.name} className="col-lg-3 col-12 fourcol-container">
              <div className="row fourcol-inner flex flex-1">
                <BgImage className="col-12 bg-image-container" label={m.name} url={upload(m.image)} />
                <div className="col-12 text-content">
                  <Editable id={`team.${teamKey(m)}.name`} />
                  <Editable id={`team.${teamKey(m)}.role`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
