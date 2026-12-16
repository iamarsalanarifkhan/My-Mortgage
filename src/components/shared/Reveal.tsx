"use client";
import type { ReactNode } from "react";
import { motion } from "motion/react";

const styles = {
  up: { from: { opacity: 0, y: 40 }, to: { opacity: 1, y: 0 } },
  left: { from: { opacity: 0, x: -60 }, to: { opacity: 1, x: 0 } },
  right: { from: { opacity: 0, x: 60 }, to: { opacity: 1, x: 0 } },
  scale: { from: { opacity: 0, scale: 0.92 }, to: { opacity: 1, scale: 1 } },
  blur: {
    from: { opacity: 0, y: 20, filter: "blur(12px)" },
    to: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  curtain: {
    from: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
    to: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
  },
};

type RevealProps = {
  children: ReactNode;
  type?: keyof typeof styles;
  delay?: number;
  className?: string;
};

export const Reveal = ({
  children,
  type = "up",
  delay = 0,
  className,
}: RevealProps) => {
  return (
    <motion.div
      className={className}
      initial={styles[type].from}
      whileInView={styles[type].to}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export const RevealItem = ({
  children,
  type = "up",
  delay = 0,
  className,
}: RevealProps) => {
  return (
    <motion.li
      className={className}
      initial={styles[type].from}
      whileInView={styles[type].to}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.li>
  );
};