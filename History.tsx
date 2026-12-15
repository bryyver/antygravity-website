import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Reveal, SectionHeading } from "./Primitives";

interface Event {
  year: string;
  title: string;
  text: string;
}

const events: Event[] = [
  {
    year: "1687",
    title: "Ньютон и закон всемирного тяготения",
    text: "Притяжение пропорционально массам и обратно пропорционально квадрату расстояния. В этой модели антигравитации нет.",
  },
  {
    year: "1915",
    title: "Общая теория относительности",
    text: "Эйнштейн показал, что гравитация — это искривление пространства-времени. Так появилась теоретическая возможность для необычных эффектов.",
  },
  {
    year: "1917",
    title: "Космологическая константа",
    text: "Эйнштейн добавил в уравнения член, дающий отталкивание. Позже он отказался от него, назвав своей «величайшей ошибкой».",
  },
  {
    year: "1948",
    title: "Эффект Казимира",
    text: "Голландский физик Хендрик Казимир предсказал силу между пластинами, возникающую из-за флуктуаций вакуума.",
  },
  {
    year: "1992",
    title: "«Гравитационное экранирование»",
    text: "Евгений Подклетнов опубликовал статью о сверхпроводящем диске, якобы снижающем вес. Независимые группы результаты не воспроизвели.",
  },
  {
    year: "1998",
    title: "Тёмная энергия",
    text: "Открыто ускоренное расширение Вселенной. Отталкивающая «константа» вернулась в физику — и принесла Нобелевскую премию в 2011 году.",
  },
  {
    year: "2016",
    title: "Гравитационные волны",
    text: "Детекторы LIGO зарегистрировали рябь пространства-времени от слияния чёрных дыр. Гравитация стала измеримой на совсем новом уровне.",
  },
];

export default function History() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const glowY = useTransform(lineScale, [0, 1], ["0%", "100%"]);

  return (
    <section id="history" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
      <SectionHeading
        eyebrow="03 — История"
        title="Путь идеи длиной в три века"
        description="От яблока Ньютона до детекторов гравитационных волн: как человечество постепенно подбиралось к вопросу «может ли тело подниматься само?»"
      />

      <div ref={ref} className="relative mt-20">
        {/* Base line */}
        <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
        {/* Scroll-driven line */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-300 via-violet-400 to-fuchsia-400 shadow-[0_0_14px_rgba(103,232,249,0.7)] md:left-1/2 md:-translate-x-1/2"
        />
        <motion.div
          style={{ top: glowY }}
          className="absolute left-[11px] h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_24px_8px_rgba(103,232,249,0.6)] md:left-[calc(50%-5.5px)]"
        />

        <ol className="space-y-14">
          {events.map((event, i) => {
            const isRight = i % 2 === 0;
            return (
              <li
                key={event.year}
                className={`relative flex flex-col pl-12 md:w-1/2 md:pl-0 ${
                  isRight ? "md:ml-auto md:pl-14" : "md:mr-auto md:pr-14 md:text-right"
                }`}
              >
                <span
                  className={`absolute left-[9px] top-2 h-4 w-4 rounded-full border-2 border-cyan-300 bg-[#04050c] md:top-3 ${
                    isRight ? "md:-left-[9px]" : "md:-right-[9px] md:left-auto"
                  }`}
                />
                <Reveal>
                  <div className="glass group rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-300/30">
                    <div className="font-display text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text">
                      {event.year}
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold text-white md:text-lg">{event.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/80">{event.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
