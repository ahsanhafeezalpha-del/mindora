"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { steps } from "@/lib/content";

const ease = [0.22, 0.7, 0.2, 1] as const;

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 58%"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    mass: 0.35,
  });

  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="shell">
        <div className="process-head">
          <div>
            <Reveal>
              <p className="eyebrow">How it works</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display" id="process-title">
                One quiet minute,
                <br />
                <em>three gentle moves.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="process-head-copy">
            <p className="lede">
              Mindora is designed to ask less of you than it gives back. No
              streaks to keep alive. No perfect version of you to chase.
            </p>
          </Reveal>
        </div>

        <div className="process-track" ref={trackRef}>
          <div className="process-rail" aria-hidden="true">
            <motion.span style={{ scaleX }} />
          </div>

          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              className="process-step"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: index * 0.11, ease }}
            >
              <div className="process-dot" aria-hidden="true">
                <span>{step.number}</span>
              </div>
              <div className="process-card">
                <span className="process-detail">{step.detail}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
