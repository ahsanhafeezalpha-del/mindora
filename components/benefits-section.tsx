"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { benefits } from "@/lib/content";

const ease = [0.22, 0.7, 0.2, 1] as const;

const icons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  care: HeartHandshake,
  shield: ShieldCheck,
};

export function BenefitsSection() {
  return (
    <section
      className="section benefits"
      id="benefit"
      aria-labelledby="benefits-title"
    >
      <div className="shell benefits-grid">
        <div className="benefits-aside">
          <div className="benefits-sticky">
            <Reveal>
              <p className="eyebrow">Why it feels different</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display" id="benefits-title">
                Less tracking.
                <br />
                <em>More understanding.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="lede">
                Most apps hand you data and call it insight. Mindora gives you
                the next step — and knows when the next step should simply be
                rest.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <a className="text-link" href="#community">
                Hear from members
                <ArrowUpRight className="icon" strokeWidth={1.7} />
              </a>
            </Reveal>
            <Reveal delay={0.24}>
              <figure className="benefit-quote">
                <blockquote>
                  “A good system should feel like being understood, not
                  measured.”
                </blockquote>
                <figcaption>
                  <span aria-hidden="true" />
                  Dr. Lena Ortiz, Clinical advisor
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <ul className="benefits-list">
          {benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon];
            return (
              <motion.li
                key={benefit.number}
                className="benefit"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.8, delay: index * 0.07, ease }}
              >
                <span className="benefit-number">{benefit.number}</span>
                <span className="benefit-icon" aria-hidden="true">
                  <Icon strokeWidth={1.5} />
                </span>
                <div className="benefit-copy">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.body}</p>
                </div>
                <span className="benefit-arrow" aria-hidden="true">
                  <ArrowUpRight strokeWidth={1.5} />
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
