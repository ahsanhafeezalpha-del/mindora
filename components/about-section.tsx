import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CheckInPanel } from "@/components/check-in-panel";
import { SunMark } from "@/components/ui/sun-mark";

const points = [
  "One clear next step, not another dashboard",
  "Guidance shaped by your patterns and pace",
  "Human clinicians within reach, when you want them",
];

export function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">
              <SunMark className="eyebrow-mark" />
              About Mindora
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="display" id="about-title">
              A quieter kind of <em>intelligence.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="lede">
              Mindora notices what your body already knows — sleep, heart
              rhythm, mood, energy — then turns those signals into guidance you
              can actually use. No noise. No judgement. Just a calmer next step.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="about-points">
              {points.map((point) => (
                <li key={point}>
                  <span className="check" aria-hidden="true">
                    <Check strokeWidth={2.2} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <a className="text-link" href="#benefit">
              See what makes it different
              <ArrowUpRight className="icon" strokeWidth={1.7} />
            </a>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="about-signature">
              Built with therapists, not just models.
            </p>
          </Reveal>
        </div>

        <CheckInPanel />
      </div>
    </section>
  );
}
