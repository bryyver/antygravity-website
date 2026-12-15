import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Fades, blurs and lifts its children into view when they enter the viewport */
export function Reveal({ children, delay = 0, y = 50, className = "" }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

/** Animated number that counts up once it becomes visible */
export function Counter({ value, decimals = 0, suffix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals).replace(".", ",")}
      {suffix}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-5 ${alignClass}`}>
      <span className="inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
        <span className="h-px w-8 bg-gradient-to-r from-cyan-300 to-transparent" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {description && <p className="text-base leading-relaxed text-slate-300/80 md:text-lg">{description}</p>}
    </Reveal>
  );
}
