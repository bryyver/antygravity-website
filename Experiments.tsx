import { AudioWaveform, Cpu, Magnet, TrainFront, type LucideIcon } from "lucide-react";
import { Reveal, SectionHeading } from "./Primitives";

interface Experiment {
  icon: LucideIcon;
  title: string;
  text: string;
  tag: string;
}

const experiments: Experiment[] = [
  {
    icon: TrainFront,
    title: "Магнитный маглев",
    text: "Поезда парят над путём без контакта с рельсами. Рекорд скорости — 603 км/ч, японский SCMaglev, 2015 год.",
    tag: "Работает",
  },
  {
    icon: Magnet,
    title: "Диамагнитная левитация",
    text: "Сильное магнитное поле удерживает воду, мелких животных и даже графен. За лягушку в поле Андрей Гейм получил Ig Nobel в 2000-м.",
    tag: "Работает",
  },
  {
    icon: AudioWaveform,
    title: "Акустическая левитация",
    text: "Стоячие ультразвуковые волны создают узлы давления, в которых удерживаются капли и крошечные частицы.",
    tag: "Работает",
  },
  {
    icon: Cpu,
    title: "Силы Казимира в микросхемах",
    text: "В микроэлектромеханике силы вакуума мешают деталям разъединяться. Инженеры учитывают их, проектируя устройства.",
    tag: "Измерено",
  },
];

export default function Experiments() {
  return (
    <section id="experiments" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
      <SectionHeading
        eyebrow="04 — Эксперименты"
        title="Левитация уже здесь. Антигравитации — пока нет"
        description="Разница важна. Все эти явления поднимают или удерживают объекты, но за счёт внешнего поля или внешней среды, а не за счёт «отключения» гравитации."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {experiments.map((exp, i) => {
          const Icon = exp.icon;
          return (
            <Reveal key={exp.title} delay={i * 0.1} className="h-full">
              <div className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-violet-300/30">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/20 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-200 transition-transform duration-500 group-hover:scale-110">
                  <Icon size={26} />
                </div>
                <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300/90">
                  {exp.tag}
                </span>
                <h3 className="font-display text-base font-semibold text-white">{exp.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/80">{exp.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
