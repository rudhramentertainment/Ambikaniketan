import React from "react";
import { motion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1];

// Fades + lifts its children in once, when they scroll into view.
// Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in App.jsx (opacity only).
const Reveal = ({ as = "div", delay = 0, y = 24, className, children, ...rest }) => {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </M>
  );
};

export default Reveal;
