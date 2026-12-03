"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Plus, Sparkles } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { moods, planItems } from "@/lib/content";
import { SunMark } from "@/components/ui/sun-mark";

const ease = [0.22, 0.7, 0.2, 1] as const;
const radius = 52;
const circumference = 2 * Math.PI * radius;

export function CheckInPanel() {
  const [moodId, setMoodId] = useState("tender");
  const [planOpen, setPlanOpen] = useState(false);
  const [completed, setCompleted] = useState<boolean[]>(
    planItems.map(() => false),
  );
  const reduce = useReducedMotion();
  const mood = moods.find((item) => item.id === moodId) ?? moods[1];

  function togglePlanItem(index: number) {
    setCompleted((current) =>
      current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
    );
  }

  return (
    <div className="checkin-scene" id="checkin">
      <div className="checkin-halo" aria-hidden="true" />

      <motion.div
        className="checkin"
        initial={reduce ? false : { opacity: 0, y: 40, rotateX: 6 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1, ease }}
      >
        <div className="checkin-top">
          <div className="checkin-id">
            <span className="checkin-avatar">
              <SunMark />
            </span>
            <div>
              <p className="checkin-kicker">Morning check-in</p>
              <p className="checkin-time">Today, 08:42</p>
            </div>
          </div>
          <span className="checkin-live">
            <span aria-hidden="true" />
            Live
          </span>
        </div>

        <div className="mood-block">
          <p className="checkin-question">How are you arriving?</p>
          <div
            className="mood-row"
            role="group"
            aria-label="Choose how you are feeling"
          >
            {moods.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mood${moodId === item.id ? " is-active" : ""}`}
                aria-pressed={moodId === item.id}
                onClick={() => setMoodId(item.id)}
              >
                <span className="mood-dot" aria-hidden="true" />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="checkin-body">
          <div className="coherence">
            <div className="coherence-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle
                  className="ring-track"
                  cx="60"
                  cy="60"
                  r={radius}
                />
                <motion.circle
                  className="ring-value"
                  cx="60"
                  cy="60"
                  r={radius}
                  strokeDasharray={circumference}
                  initial={
                    reduce
                      ? false
                      : { strokeDashoffset: circumference }
                  }
                  animate={{
                    strokeDashoffset:
                      circumference * (1 - mood.coherence / 100),
                  }}
                  transition={{ type: "spring", stiffness: 60, damping: 16 }}
                />
              </svg>
              <div className="coherence-inner">
                <span className="coherence-number" aria-hidden="true">
                  {mood.coherence}
                </span>
                <span className="coherence-label">coherence</span>
              </div>
            </div>
            <p className="coherence-caption">Your body, in context</p>
          </div>

          <div className="checkin-insight" aria-live="polite">
            <span className="ai-badge">
              <Sparkles aria-hidden="true" strokeWidth={1.6} />
              Mindora insight
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mood.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease }}
              >
                <p className="insight-copy">{mood.insight}</p>
                <p className="insight-note">{mood.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="plan">
          <button
            type="button"
            className="plan-toggle"
            aria-expanded={planOpen}
            aria-controls="daily-plan"
            onClick={() => setPlanOpen((value) => !value)}
          >
            <span>{planOpen ? "Today’s plan" : "Open today’s plan"}</span>
            <motion.span
              className="plan-plus"
              animate={{ rotate: planOpen ? 45 : 0 }}
              transition={{ duration: 0.4, ease }}
              aria-hidden="true"
            >
              <Plus strokeWidth={1.7} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {planOpen && (
              <motion.div
                id="daily-plan"
                className="plan-body"
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduce ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <ul>
                  {planItems.map((item, index) => (
                    <li key={item}>
                      <button
                        type="button"
                        className={completed[index] ? "is-done" : undefined}
                        onClick={() => togglePlanItem(index)}
                        aria-pressed={completed[index]}
                      >
                        <span className="plan-tick" aria-hidden="true">
                          {completed[index] && <Check strokeWidth={2.2} />}
                        </span>
                        <span>{item}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="plan-footnote">
                  Small enough to begin. Enough to count.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <p className="checkin-caption">
        <span aria-hidden="true" />
        A live preview — no account needed
      </p>
    </div>
  );
}
