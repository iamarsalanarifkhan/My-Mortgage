"use client";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const ParallaxBg = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-[10%] h-[120%]"
      >
        {children}
      </motion.div>
    </div>
  );
};
