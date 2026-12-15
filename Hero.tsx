import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import AntigravityFigure from "./AntigravityFigure";

const TITLE = "АНТИГРАВИТАЦИЯ";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* 3D-like levitating figure */}
      <div className="absolute inset-0">
        <AntigravityFigure className="h-full w-full" centerY={0.73} scale={0.95} />
      </div>

      {/* Fade into the page below */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#04050c]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center px-6 pt-36 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-cyan-200/90"
        >
          <Sparkles size={14} className="text-cyan-300" />
          Физика · Мечта · Будущее
        </motion.div>

        <h1 className="gradient-text font-display text-[clamp(2.2rem,8.5vw,6.8rem)] font-extrabold leading-[0.95] tracking-tight">
          {TITLE.split("").map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 60, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, delay: 0.5 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300/90 md:text-xl"
        >
          Сила, которая поднимает то, что должно падать. Разбираем, что говорит физика, какие гипотезы
          существуют и почему мы всё ещё не можем просто взять и взлететь.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#concept"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 px-8 py-3.5 text-sm font-semibold text-[#04050c] shadow-[0_0_40px_-5px_rgba(103,232,249,0.6)] transition-transform duration-300 hover:scale-105"
          >
            <span className="relative z-10">Погрузиться в тему</span>
            <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#simulator"
            className="glass rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
          >
            Попробовать симулятор
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#concept"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/25">
          <span className="mt-2 h-2 w-1 rounded-full bg-cyan-300" style={{ animation: "scroll-dot 1.8s ease-in-out infinite" }} />
        </span>
        <span className="flex items-center gap-2">
          Листай <ArrowDown size={12} className="animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
