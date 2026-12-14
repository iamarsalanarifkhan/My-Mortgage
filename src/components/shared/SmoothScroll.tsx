"use client";
import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import "lenis/dist/lenis.css";

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  return (
    <ReactLenis root>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
};
