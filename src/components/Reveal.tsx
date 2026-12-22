import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SLIDE_EASE } from "@/lib/motion";

const OFFSETS = {
  left: { x: -80, y: 0 },
  right: { x: 80, y: 0 },
  up: { x: 0, y: 50 },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** The side it slides in from. */
  from?: keyof typeof OFFSETS;
}

/** Slides its content into place the first time it is scrolled into view. */
export const Reveal = ({ children, className, delay = 0, from = "up" }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, ...OFFSETS[from] }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -40px 0px" }}
    transition={{ duration: 0.7, delay, ease: SLIDE_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);
