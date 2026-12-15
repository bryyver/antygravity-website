import { useRef, type MouseEvent, type ReactNode } from "react";
import { Atom, FlaskConical, Layers, Orbit } from "lucide-react";
import { Reveal, SectionHeading } from "./Primitives";

interface Principle {
  icon: ReactNode;
  title: string;
  text: string;
  status: string;
  tone: "cyan" | "violet" | "amber" | "emerald";
}

const principles: Principle[] = [
  {
    icon: <Layers size={22} />,
    title: "Экранирование гравитации",
    text: "Идея поставить между телами «щит», который задерживает притяжение, как металлическая клетка задерживает радиоволны.",
    status: "Не подтверждено",
    tone: "amber",
  },
  {
    icon: <Atom size={22} />,
    title: "Отрицательная масса",
    text: "Частица с отрицательной массой отталкивалась бы от обычной материи и падала бы вверх. Такое допускают некоторые теории, но ни одной подобной частицы не найдено.",
    status: "Гипотеза",
    tone: "violet",
  },
  {
    icon: <Orbit size={22} />,
    title: "Тёмная энергия",
    text: "Она создаёт отталкивание в масштабах всей Вселенной: благодаря ей расширение космоса ускоряется. Но на Земле этот эффект ничтожно мал.",
    status: "Наблюдается в космосе",
    tone: "cyan",
  },
  {
    icon: <FlaskConical size={22} />,
    title: "Эффект Казимира",
    text: "Между двумя пластинами в вакууме возникает реальная сила, порождённая квантовыми флуктуациями. Её измерили, но это притяжение, а не подъём.",
    status: "Измерено в лаборатории",
    tone: "emerald",
  },
];

const toneClasses: Record<Principle["tone"], { badge: string; icon: string }> = {
  cyan: { badge: "border-cyan-300/30 bg-cyan-300/10 text-cyan-200", icon: "from-cyan-300/30 to-cyan-500/5 text-cyan-200" },
  violet: { badge: "border-violet-300/30 bg-violet-300/10 text-violet-200", icon: "from-violet-300/30 to-violet-500/5 text-violet-200" },
  amber: { badge: "border-amber-300/30 bg-amber-300/10 text-amber-200", icon: "from-amber-300/30 to-amber-500/5 text-amber-200" },
  emerald: { badge: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200", icon: "from-emerald-300/30 to-emerald-500/5 text-emerald-200" },
};

function PrincipleCard({ item, index }: { item: Principle; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const tone = toneClasses[item.tone];

  return (
    <Reveal delay={index * 0.12}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        className="card-glow glass group relative h-full overflow-hidden rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-2"
      >
        <div className="mb-6 flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tone.icon} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
            {item.icon}
          </div>
          <span className={`rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider ${tone.badge}`}>
            {item.status}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300/80">{item.text}</p>
      </div>
    </Reveal>
  );
}

export default function Concept() {
  return (
    <>
      <section id="concept" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
        <div className="grid items-start gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="01 — Определение"
              title="Что такое антигравитация?"
              description="Антигравитация — гипотетическое явление, при котором тело создаёт силу, направленную против притяжения, и поднимается без опоры."
            />
            <Reveal delay={0.2} className="space-y-5 text-base leading-relaxed text-slate-300/85 md:text-lg">
              <p>
                В классической механике Ньютона гравитация всегда притягивает массы друг к другу. Поэтому прямой
                «антигравитации» там нет, и всё, что поднимается с земли, должно на что-то опираться или
                что-то толкать.
              </p>
              <p>
                Вопрос в том, допускает ли её общая теория относительности, квантовая теория поля и космология.
                Ответ неожиданно тонкий: отталкивание существует в масштабах всей Вселенной, но его не удаётся
                «включить» на столе.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="lg:mt-24">
            <figure className="glass relative overflow-hidden rounded-3xl p-8 md:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl" />
              <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-cyan-400/25 blur-3xl" />
              <blockquote className="relative font-display text-xl leading-snug text-white md:text-2xl">
                «Гравитация — самая слабая из четырёх фундаментальных сил, но она единственная всегда тянет вниз
                и никогда не отталкивает.»
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3 text-sm text-slate-400">
                <span className="h-px w-10 bg-gradient-to-r from-cyan-300 to-transparent" />
                Ключевая загадка физики
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section id="principles" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
        <SectionHeading
          eyebrow="02 — Принципы"
          title="Четыре идеи, которые звучат как фантастика"
          description="Каждая из них опирается на настоящую физику, но статус у них очень разный. Ниже — честная картина того, что известно."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {principles.map((item, i) => (
            <PrincipleCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
