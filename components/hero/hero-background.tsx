"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const dust = [
  { x: "12%", y: "24%", size: 3, delay: 0.2, duration: 16 },
  { x: "22%", y: "68%", size: 2, delay: 1.8, duration: 19 },
  { x: "31%", y: "38%", size: 2.5, delay: 0.9, duration: 22 },
  { x: "44%", y: "16%", size: 2, delay: 2.4, duration: 17 },
  { x: "56%", y: "72%", size: 3, delay: 1.1, duration: 20 },
  { x: "67%", y: "28%", size: 2, delay: 0.4, duration: 18 },
  { x: "76%", y: "58%", size: 2.5, delay: 2, duration: 23 },
  { x: "84%", y: "36%", size: 2, delay: 1.4, duration: 16 },
  { x: "91%", y: "74%", size: 3, delay: 0.7, duration: 21 },
  { x: "18%", y: "86%", size: 2, delay: 2.8, duration: 24 },
  { x: "62%", y: "88%", size: 2, delay: 1.6, duration: 19 },
];

export function HeroBackground() {
  const reduce = useReducedMotion();

  return (
    <div className="hero-bg" aria-hidden="true">
      <motion.div
        className="hero-bg-image"
        initial={reduce ? false : { scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 0.7, 0.2, 1] }}
      >
        <Image
          src="/images/forest-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg-photo"
        />
      </motion.div>

      <motion.video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/forest-bg.webp"
        tabIndex={-1}
        disablePictureInPicture
        initial={reduce ? false : { opacity: 0, scale: 1.12 }}
        animate={{ opacity: 0.55, scale: 1.08 }}
        transition={{ duration: 2.4, ease: [0.22, 0.7, 0.2, 1] }}
      >
        <source src="/media/forest-motion.mp4" type="video/mp4" />
      </motion.video>

      <div className="hero-light" />
      <div className="hero-wash" />
      <div className="hero-pointer" />
      <div className="hero-grain" />

      {!reduce && (
        <div className="hero-dust">
          {dust.map((particle, index) => (
            <motion.span
              key={index}
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                y: [0, -22, 6, 0],
                x: [0, 10, -6, 0],
                opacity: [0, 0.5, 0.18, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
