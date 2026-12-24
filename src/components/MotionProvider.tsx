"use client";

import { MotionConfig } from "motion/react";

// Turns off movement for visitors who ask their device for reduced motion.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
