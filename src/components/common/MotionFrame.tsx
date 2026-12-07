"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

export type FrameVariant =
  | "rise"
  | "focus"
  | "curtain"
  | "slide-left"
  | "slide-right"
  | "scale"
  | "card-tilt";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export const frameVariantsMap: Record<FrameVariant, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, ease: ARCHITECTURAL_EASE },
    },
  },
  focus: {
    hidden: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.78, ease: ARCHITECTURAL_EASE },
    },
  },
  curtain: {
    hidden: { opacity: 0, clipPath: "inset(14% 0% 0% 0% round 26px)", scale: 1.04 },
    visible: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0% round 26px)",
      scale: 1,
      transition: { duration: 0.85, ease: ARCHITECTURAL_EASE },
    },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -42 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.74, ease: ARCHITECTURAL_EASE },
    },
  },
  "slide-right": {
    hidden: { opacity: 0, x: 42 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.74, ease: ARCHITECTURAL_EASE },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: ARCHITECTURAL_EASE },
    },
  },
  "card-tilt": {
    hidden: { opacity: 0, y: 40, rotateX: 8, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 0.76, ease: ARCHITECTURAL_EASE },
    },
  },
};

interface MotionFrameProps {
  children: React.ReactNode;
  variant?: FrameVariant;
  delay?: number;
  className?: string;
}

export function MotionFrame({
  children,
  variant = "rise",
  delay = 0,
  className = "",
}: MotionFrameProps) {
  const baseVariant = frameVariantsMap[variant];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: baseVariant.hidden,
        visible: {
          ...baseVariant.visible,
          transition: {
            duration: 0.75,
            ease: ARCHITECTURAL_EASE,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function MotionStaggerGrid({
  children,
  className = "",
  staggerDelay = 0.09,
}: MotionStaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps {
  children: React.ReactNode;
  variant?: FrameVariant;
  className?: string;
}

export function MotionStaggerItem({
  children,
  variant = "rise",
  className = "",
}: MotionStaggerItemProps) {
  return (
    <motion.div variants={frameVariantsMap[variant]} className={className}>
      {children}
    </motion.div>
  );
}
