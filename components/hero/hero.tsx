"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { HeroBackground } from "@/components/hero/hero-background";
import { SignalCards } from "@/components/hero/signal-cards";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.22, 0.7, 0.2, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  function handlePointer(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
      onPointerMove={handlePointer}
    >
      <HeroBackground />

      <div className="hero-copy">
        <h1 id="hero-title">
          <span className="line-mask">
            <motion.span
              className="line"
              initial={
                reduce
                  ? false
                  : { y: "118%", opacity: 0, filter: "blur(10px)" }
              }
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.38, ease }}
            >
              Smarter Mental Health,
            </motion.span>
          </span>
          <span className="line-mask">
            <motion.span
              className="line"
              initial={
                reduce
                  ? false
                  : { y: "118%", opacity: 0, filter: "blur(10px)" }
              }
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.5, ease }}
            >
              Powered by <em>AI</em>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero-sub"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78, ease }}
        >
          Get instant mental health insights, personalized advice, and
          <br className="sub-break" /> virtual care, anytime, anywhere.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
        >
          <Magnetic className="hero-cta-magnet">
            <a className="button button--dark button--lg" href="#checkin">
              <span>Get Started Today</span>
              <span className="button-orb">
                <ArrowUpRight strokeWidth={1.7} />
              </span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.p
          className="hero-trust"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.08 }}
        >
          <ShieldCheck aria-hidden="true" strokeWidth={1.6} />
          <span>Private by design</span>
          <span className="trust-dot" aria-hidden="true" />
          <span>Clinician-reviewed care</span>
        </motion.p>
      </div>

      <SignalCards />
    </section>
  );
}
