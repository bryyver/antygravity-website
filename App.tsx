import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import History from "./components/History";
import Experiments from "./components/Experiments";
import Simulator from "./components/Simulator";
import Facts from "./components/Facts";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { duration: 1.6 },
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 shadow-[0_0_12px_rgba(103,232,249,0.7)]"
    />
  );
}

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04050c]">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -left-40 top-[-10%] h-[38rem] w-[38rem] animate-drift rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute -right-40 top-[30%] h-[42rem] w-[42rem] animate-drift-slow rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="absolute bottom-[-20%] left-[20%] h-[36rem] w-[36rem] animate-drift rounded-full bg-fuchsia-500/10 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#04050c_75%)]" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-slate-100 selection:bg-violet-500/40">
      <SmoothScroll />
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <History />
        <Experiments />
        <Simulator />
        <Facts />
      </main>
    </div>
  );
}
