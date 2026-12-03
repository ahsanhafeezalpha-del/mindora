"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { Counter } from "@/components/ui/counter";

const ease = [0.22, 0.7, 0.2, 1] as const;

const sleep = [
  { value: 64, day: "M" },
  { value: 74, day: "T" },
  { value: 57, day: "W" },
  { value: 78, day: "T" },
  { value: 68, day: "F" },
  { value: 56, day: "S" },
  { value: 65, day: "S" },
];

function TiltCard({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index: number;
  className: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 20, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20, mass: 0.5 });

  function handleMove(event: React.PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 8);
    rotateX.set((py - 0.5) * -7);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className="card-wrap"
      initial={reduce ? false : { opacity: 0, y: 52 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.86, delay: 0.72 + index * 0.11, ease }}
    >
      <motion.article
        ref={ref}
        className={`card ${className}`}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        whileHover={reduce ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onPointerMove={handleMove}
        onPointerLeave={reset}
      >
        {children}
        <span className="card-glare" aria-hidden="true" />
      </motion.article>
    </motion.div>
  );
}

export function SignalCards() {
  const reduce = useReducedMotion();
  const later = (delay: number) => (reduce ? 0 : delay);

  return (
    <section
      className="cards"
      aria-label="A glimpse of your daily health signals"
    >
      <TiltCard index={0} className="card--sleep">
        <div className="photo photo--sleep">
          <Image
            src="/images/sleep.webp"
            alt="A woman resting with closed eyes in warm forest light"
            fill
            sizes="(max-width: 559px) 90vw, 330px"
            className="card-photo"
          />
          <div className="scrim" />
          <div className="card-ui">
            <div className="card-head">
              <h2 className="card-title">Sleep</h2>
              <span className="card-tag">7 nights</span>
            </div>
            <div className="sleep">
              <div
                className="bars"
                role="img"
                aria-label="Sleep quality over seven nights: 64, 74, 57, 78, 68, 56 and 65 percent"
              >
                {sleep.map((night, index) => (
                  <div className="bar-col" key={`${night.day}-${index}`}>
                    <Counter
                      className="bar-pct"
                      value={night.value}
                      delay={later(1.05 + index * 0.055)}
                      duration={0.8}
                    />
                    <span className="bar-track">
                      <motion.span
                        className="bar"
                        style={{ "--v": night.value } as React.CSSProperties}
                        initial={reduce ? false : { scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: 0.7,
                          delay: later(1.12 + index * 0.055),
                          ease,
                        }}
                      />
                    </span>
                    <span className="bar-day">{night.day}</span>
                  </div>
                ))}
              </div>
              <p className="note">
                42 minutes more rest than your weekly average
              </p>
            </div>
          </div>
        </div>
      </TiltCard>

      <TiltCard index={1} className="card--bio">
        <div className="photo photo--bio">
          <Image
            src="/images/biomarkers.webp"
            alt="A man in an olive tee standing among ferns"
            fill
            sizes="(max-width: 559px) 90vw, 330px"
            className="card-photo"
          />
          <div className="scrim" />
          <div className="card-ui">
            <div className="card-head">
              <h2 className="card-title">Biomarkers</h2>
              <span className="card-tag">Blood panel</span>
            </div>
            <div className="bio">
              <div className="bio-chip">
                <div className="bio-top">
                  <div className="bio-value">
                    <Counter
                      value={10.8}
                      decimals={1}
                      delay={later(1.15)}
                      duration={1}
                    />
                    <span className="bio-unit">g/dl</span>
                  </div>
                  <div className="bio-status">Borderline low</div>
                </div>
                <div className="bio-label">Ferritin · Blood iron</div>
              </div>
              <p className="note">
                Iron stores are trending back toward your baseline
              </p>
            </div>
          </div>
        </div>
      </TiltCard>

      <TiltCard index={2} className="card--hrv">
        <div className="photo photo--hrv">
          <Image
            src="/images/hrv.webp"
            alt="A woman tilting her head back with closed eyes, breathing in sunlight"
            fill
            sizes="(max-width: 559px) 90vw, 330px"
            className="card-photo"
          />
          <div className="scrim" />
          <div className="card-ui">
            <div className="card-head">
              <h2 className="card-title">HRV</h2>
              <span className="card-tag">Today</span>
            </div>
            <div className="hrv">
              <svg
                className="chart"
                viewBox="0 0 276 92"
                role="img"
                aria-label="Heart rate variability over seven days: 37, 36, 29, 35, 27, 45 and 40 milliseconds"
              >
                <defs>
                  <linearGradient id="hrvFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" stopOpacity=".34" />
                    <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="grid">
                  <line x1="12" y1="20" x2="264" y2="20" />
                  <line x1="12" y1="47" x2="264" y2="47" />
                  <line x1="12" y1="74" x2="264" y2="74" />
                </g>
                <motion.path
                  className="hrv-area"
                  d="M12,40.67 C19,41.22 40,39.56 54,44 C68,48.44 82,66.78 96,67.33 C110,67.89 124,46.22 138,47.33 C152,48.44 166,68.44 180,74 C194,68.44 208,4.89 222,14 C236,4.89 257,28.22 264,30.67 L264,86 L12,86 Z"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: later(1.9) }}
                />
                <motion.path
                  className="hrv-line"
                  d="M12,40.67 C19,41.22 40,39.56 54,44 C68,48.44 82,66.78 96,67.33 C110,67.89 124,46.22 138,47.33 C152,48.44 166,68.44 180,74 C194,68.44 208,4.89 222,14 C236,4.89 257,28.22 264,30.67"
                  fill="none"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.5,
                    delay: later(1.3),
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
                <g className="hrv-dots">
                  {[
                    [12, 40.67],
                    [54, 44],
                    [96, 67.33],
                    [138, 47.33],
                    [180, 74],
                    [222, 14],
                  ].map(([cx, cy], index) => (
                    <motion.circle
                      key={`${cx}-${cy}`}
                      cx={cx}
                      cy={cy}
                      r="2.35"
                      initial={reduce ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.4,
                        delay: later(1.55 + index * 0.08),
                        ease,
                      }}
                    />
                  ))}
                  <circle className="dot-halo" cx="264" cy="30.67" r="7.2" />
                  <motion.circle
                    cx="264"
                    cy="30.67"
                    r="3.3"
                    initial={reduce ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, delay: later(2.1), ease }}
                  />
                </g>
              </svg>
              <div className="days" aria-hidden="true">
                <span>M</span>
                <span>T</span>
                <span>W</span>
                <span>T</span>
                <span>F</span>
                <span>S</span>
                <span>S</span>
              </div>
              <p className="note">
                Your HRV was within the typical range (35 – 40)
              </p>
            </div>
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
