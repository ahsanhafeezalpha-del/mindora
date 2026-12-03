"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Radio,
  Stethoscope,
  Users,
} from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { testimonials } from "@/lib/content";

const ease = [0.22, 0.7, 0.2, 1] as const;
const tones = ["#A9D18E", "#D8C08E", "#AFC4A2", "#C7B7A0", "#B8C6A6"];

export function CommunitySection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const testimonial = testimonials[index];

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  function go(direction: number) {
    setIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length,
    );
  }

  return (
    <section
      className="section community"
      id="community"
      aria-labelledby="community-title"
    >
      <div className="shell community-grid">
        <div className="community-copy">
          <Reveal>
            <p className="eyebrow">Community</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="display" id="community-title">
              You’re in
              <br />
              <em>quiet company.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede">
              A hundred thousand people learning to listen to themselves a
              little more gently. No feeds to perform for. No highlight reel.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="community-members">
              <div className="avatar-stack" aria-hidden="true">
                {tones.map((tone, avatarIndex) => (
                  <span
                    key={tone}
                    style={{ "--tone": tone } as CSSProperties}
                  >
                    {testimonials[avatarIndex % testimonials.length].initials}
                  </span>
                ))}
              </div>
              <p>
                <strong>
                  <Counter value={120} suffix="k+" />
                </strong>
                members finding their quiet
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="community-list">
              <li>
                <Users aria-hidden="true" strokeWidth={1.5} />
                Moderated peer circles, every week
              </li>
              <li>
                <Radio aria-hidden="true" strokeWidth={1.5} />
                Live grounding sessions, day and night
              </li>
              <li>
                <Stethoscope aria-hidden="true" strokeWidth={1.5} />
                Clinician office hours, without the wait
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="community-quotes-wrap">
          <div
            className="community-quotes"
            role="region"
            aria-roledescription="carousel"
            aria-label="Member stories"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="quote-top">
              <span className="quote-mark" aria-hidden="true">
                <Quote strokeWidth={1.5} />
              </span>
              <span>Member stories</span>
              <span className="quote-count">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>

            <div className="quote-stage">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={testimonial.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <figcaption>
                    <span
                      className="quote-avatar"
                      style={
                        { "--tone": testimonial.tone } as CSSProperties
                      }
                      aria-hidden="true"
                    >
                      {testimonial.initials}
                    </span>
                    <span className="quote-person">
                      <strong>{testimonial.name}</strong>
                      <small>{testimonial.detail}</small>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="quote-controls">
              <div className="quote-dots">
                {testimonials.map((item, dotIndex) => (
                  <button
                    key={item.name}
                    type="button"
                    className={dotIndex === index ? "is-active" : undefined}
                    aria-label={`Show story from ${item.name}`}
                    aria-current={dotIndex === index ? "true" : undefined}
                    onClick={() => setIndex(dotIndex)}
                  />
                ))}
              </div>
              <div className="quote-arrows">
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={() => go(-1)}
                >
                  <ArrowLeft strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  aria-label="Next story"
                  onClick={() => go(1)}
                >
                  <ArrowRight strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <span
              key={index}
              className={`quote-timer${paused ? " is-paused" : ""}${
                reduce ? " is-static" : ""
              }`}
              aria-hidden="true"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
