import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";

export function ClosingCta() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="shell closing-inner">
        <Reveal>
          <p className="eyebrow eyebrow--light">Start quietly</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="display display--light" id="closing-title">
            A calmer mind starts
            <br />
            <em>with one quiet minute.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="closing-copy">
            No streak to protect. No perfect version of you to chase. Just a
            gentler way to understand what you need.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <Magnetic className="closing-cta">
            <a className="button button--cream button--lg" href="#checkin">
              <span>Begin your first check-in</span>
              <span className="button-orb">
                <ArrowUpRight strokeWidth={1.7} />
              </span>
            </a>
          </Magnetic>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="closing-fine">
            Free for 7 days <span aria-hidden="true">·</span> No card required{" "}
            <span aria-hidden="true">·</span> Cancel anytime
          </p>
        </Reveal>
      </div>
    </section>
  );
}
