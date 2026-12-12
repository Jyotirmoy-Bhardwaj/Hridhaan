"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion, useMotionValue, useTransform, animate } from "framer-motion";

export default function AnimatedCounter({
  target,
  suffix = "",
  className = "",
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    if (!isInView) return;
    setDisplay(0);
    const controls = animate(count, target, {
      duration: 1.6,
      ease: [0.22, 0.61, 0.36, 1],
    });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [isInView, target, count, rounded]);

  return (
    <motion.span ref={ref} className={className}>
      {display !== null ? `${display}${suffix}` : " "}
    </motion.span>
  );
}
