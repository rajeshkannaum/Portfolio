"use client";

import { motion } from "motion/react";

/** Each route enters with a soft fade and de-blur. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="route-transition"
      initial={{ opacity: 0, filter: "blur(8px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
