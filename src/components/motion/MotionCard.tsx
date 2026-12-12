"use client";

import { motion, type HTMLMotionProps } from "motion/react";

interface MotionCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  hoverLift?: boolean;
}

export default function MotionCard({
  children,
  className = "",
  delay = 0,
  hoverLift = true,
  ...rest
}: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        hoverLift
          ? {
              y: -5,
              scale: 1.012,
              transition: { type: "spring", stiffness: 380, damping: 24 },
            }
          : undefined
      }
      whileTap={hoverLift ? { scale: 0.99 } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
