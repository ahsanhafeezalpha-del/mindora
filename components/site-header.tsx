"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/content";
import { SunMark } from "@/components/ui/sun-mark";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 899) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          open ? " is-open" : ""
        }`}
      >
        <div className="header-inner">
          <a
            className="brand"
            href="#home"
            aria-label="Mindora home"
            onClick={() => setOpen(false)}
          >
            <SunMark className="brand-mark" />
            <span>Mindora</span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={active === item.id ? "is-active" : undefined}
                aria-current={active === item.id ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="button button--dark header-contact"
              href="mailto:hello@mindora.app"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="icon" strokeWidth={1.7} />
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu-overlay"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{
              duration: reduce ? 0.2 : 0.65,
              ease: [0.22, 0.7, 0.2, 1],
            }}
          >
            <div className="menu-overlay-inner">
              <p className="menu-eyebrow">Take a quieter route</p>
              <nav className="menu-nav" aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.18 + index * 0.07,
                      duration: reduce ? 0.2 : 0.55,
                      ease: [0.22, 0.7, 0.2, 1],
                    }}
                  >
                    <span className="menu-index">0{index + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight className="menu-arrow" strokeWidth={1.4} />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="menu-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : 0.55, duration: 0.5 }}
              >
                <a
                  className="button button--cream"
                  href="mailto:hello@mindora.app"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="icon" strokeWidth={1.7} />
                </a>
                <p>
                  Private by design.
                  <br />
                  Human when it matters.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
