import { Car, Rocket, Building2, HeartPulse } from "lucide-react";
import { Counter, Reveal, SectionHeading } from "./Primitives";

const stats = [
  { value: 9.8, decimals: 1, suffix: " м/с²", label: "ускорение свободного падения у поверхности Земли" },
  { value: 603, suffix: " км/ч", label: "рекорд скорости маглева (Япония, 2015)" },
  { value: 4, label: "фундаментальных взаимодействия — гравитация самая слабая" },
  { value: 2011, label: "год Нобелевской премии за открытие тёмной энергии" },
];

const applications = [
  {
    icon: Car,
    title: "Транспорт без трения",
    text: "Машины и поезда без колёс и рельсов: никакого трения качения и почти нулевой износ.",
  },
  {
    icon: Rocket,
    title: "Дешёвый выход в космос",
    text: "Вывод грузов на орбиту без гигантских топливных баков — главная статья расходов ракетной отрасли.",
  },
  {
    icon: Building2,
    title: "Строительство без кранов",
    text: "Блоки и конструкции можно поднимать и устанавливать бесконтактно, без тяжёлой техники.",
  },
  {
    icon: HeartPulse,
    title: "Бесконтактная медицина",
    text: "Перемещение капель, клеток и образцов без контакта с поверхностью. Акустические левитаторы уже работают в лабораториях.",
  },
];

export default function Facts() {
  return (
    <>
      <section id="facts" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="06 — Цифры"
          title="Гравитация в числах"
          description="Несколько фактов, которые помогают почувствовать масштаб задачи."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="glass group relative h-full overflow-hidden rounded-3xl p-7">
                <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-400/30 to-violet-500/30 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                <div className="font-display text-4xl font-bold text-white md:text-5xl">
                  <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix ?? ""} />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300/80">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="applications" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="07 — Если бы она существовала"
          title="Что изменила бы настоящая антигравитация"
          description="Пока это мечта, но именно такие мечты заставляли учёных проверять самые смелые уравнения."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {applications.map((app, i) => {
            const Icon = app.icon;
            return (
              <Reveal key={app.title} delay={i * 0.1}>
                <div className="glass group flex h-full gap-6 rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-300/30">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/25 to-violet-500/25 text-cyan-100 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">{app.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/80">{app.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/15 px-8 py-20 text-center md:px-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/20" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/10" />
            <p className="relative mx-auto max-w-3xl font-display text-2xl leading-snug text-white md:text-4xl">
              Гравитация — это привычка Вселенной. Антигравитация — вопрос, на который физика ещё не ответила.
            </p>
            <a
              href="#top"
              className="relative mt-10 inline-flex rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Вернуться наверх ↑
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="relative mx-auto mt-32 max-w-6xl border-t border-white/10 px-6 py-10 text-sm text-slate-500">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-display text-xs uppercase tracking-[0.25em] text-slate-400">Антигравитация</span>
          <span>Сайт о науке, мечтах и самой загадочной силе Вселенной · 2026</span>
        </div>
      </footer>
    </>
  );
}
