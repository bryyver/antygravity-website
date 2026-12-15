import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Primitives";

const G = 9.81; // m/s^2
const MASS = 1; // kg

function getStatus(k: number) {
  if (k < 0.98) return { label: "Гравитация побеждает", hint: "Тело падает и лежит на поверхности", color: "text-slate-300" };
  if (k <= 1.02) return { label: "Баланс сил", hint: "Левитация: вес компенсирован полностью", color: "text-cyan-200" };
  return { label: "Антигравитация побеждает", hint: "Тело поднимается всё выше и выше", color: "text-violet-200" };
}

/** Visual height (px) of the object for a given ratio k = F_антигр / F_тяжести */
function getHeight(k: number) {
  if (k < 0.98) return 0;
  return 120 + (k - 1) * 500;
}

export default function Simulator() {
  const [k, setK] = useState(0);
  const weight = MASS * G;
  const antiForce = k * weight;
  const net = weight - antiForce;
  const height = getHeight(k);
  const status = getStatus(k);
  const shadowOpacity = Math.max(0.1, 1 - height / 300);

  return (
    <section id="simulator" className="relative mx-auto max-w-6xl px-6 pt-32 md:pt-44">
      <SectionHeading
        eyebrow="05 — Симулятор"
        title="Что будет, если силы сравняются?"
        description="Учебная модель. Двигай ползунок и смотри, как меняется равнодействующая. Это иллюстрация законов Ньютона, а не описание реальной технологии."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Controls */}
        <Reveal>
          <div className="glass flex h-full flex-col gap-8 rounded-3xl p-8">
            <div>
              <div className="flex items-end justify-between">
                <span className="text-sm text-slate-400">Сила антигравитации</span>
                <span className="font-display text-3xl font-semibold text-white tabular-nums">
                  {Math.round(k * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1.5}
                step={0.01}
                value={k}
                onChange={(e) => setK(Number(e.target.value))}
                aria-label="Сила антигравитации"
                className="antigrav-range mt-6 w-full cursor-pointer"
              />
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>0%</span>
                <span>100% = вес</span>
                <span>150%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Readout label="Вес тела" value={`${weight.toFixed(2)} Н`} />
              <Readout label="Антигравитация" value={`${antiForce.toFixed(2)} Н`} />
              <Readout
                label="Равнодействующая"
                value={`${net > 0 ? "+" : ""}${net.toFixed(2)} Н`}
                accent={net > 0.05 ? "down" : net < -0.05 ? "up" : "balance"}
              />
              <Readout
                label="Ускорение тела"
                value={`${net > 0 ? "+" : ""}${(net / MASS).toFixed(2)} м/с²`}
              />
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-display text-sm text-white">
                <span className={status.color}>{status.label}</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">{status.hint}</p>
              <p className="mt-4 font-mono text-xs text-slate-500">F = m·g − F<sub>антигр</sub> = {MASS}·{G} − {antiForce.toFixed(2)}</p>
            </div>
          </div>
        </Reveal>

        {/* Stage */}
        <Reveal delay={0.15}>
          <div className="glass relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-3xl">
            <div className="absolute inset-0 grid-bg opacity-60" />
            <div className="absolute left-1/2 top-10 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative flex flex-1 items-end justify-center pb-24">
              {/* Ground */}
              <div className="absolute inset-x-10 bottom-24 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

              {/* Shadow */}
              <motion.div
                animate={{ scale: 1 - height / 900, opacity: shadowOpacity }}
                transition={{ type: "spring", stiffness: 90, damping: 16 }}
                className="absolute bottom-[5.5rem] h-4 w-28 rounded-[50%] bg-black/70 blur-md"
              />

              {/* Object */}
              <motion.div
                animate={{ y: -height }}
                transition={{ type: "spring", stiffness: 90, damping: 16 }}
                className="relative"
              >
                <div className="relative h-20 w-20">
                  <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-500 shadow-[0_0_60px_10px_rgba(103,232,249,0.35)]" />
                  <span className="absolute inset-[3px] rounded-[14px] bg-gradient-to-br from-white/50 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-semibold text-[#04050c]">
                    1 кг
                  </span>
                </div>
                {/* Arrows showing forces */}
                <motion.div
                  animate={{ opacity: k > 0.02 ? 1 : 0 }}
                  className="absolute -right-10 top-0 flex flex-col items-center gap-1 text-violet-200"
                >
                  <motion.span
                    animate={{ height: 12 + k * 40 }}
                    className="block w-0.5 rounded-full bg-gradient-to-t from-violet-400 to-transparent"
                  />
                  <span className="text-[10px] uppercase tracking-widest">F↑</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: 1 }}
                  className="absolute -left-10 top-0 flex flex-col items-center gap-1 text-slate-400"
                >
                  <span
                    className="block w-0.5 rounded-full bg-gradient-to-b from-slate-400 to-transparent"
                    style={{ height: 52 }}
                  />
                  <span className="text-[10px] uppercase tracking-widest">mg↓</span>
                </motion.div>
              </motion.div>
            </div>

            <div className="relative z-10 border-t border-white/10 px-6 py-4 text-center text-xs uppercase tracking-[0.25em] text-slate-500">
              Поверхность
            </div>
          </div>
        </Reveal>
      </div>

      <style>{`
        .antigrav-range {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 999px;
          background: linear-gradient(90deg, #22d3ee 0%, #a855f7 100%);
          outline: none;
        }
        .antigrav-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 0 6px rgba(103, 232, 249, 0.2), 0 0 24px rgba(168, 85, 247, 0.8);
          transition: transform 0.2s ease;
        }
        .antigrav-range::-webkit-slider-thumb:hover { transform: scale(1.15); }
        .antigrav-range::-moz-range-thumb {
          width: 26px;
          height: 26px;
          border: none;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 0 6px rgba(103, 232, 249, 0.2), 0 0 24px rgba(168, 85, 247, 0.8);
        }
      `}</style>
    </section>
  );
}

function Readout({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "up" | "down" | "balance";
}) {
  const color =
    accent === "up" ? "text-violet-200" : accent === "down" ? "text-rose-200" : accent === "balance" ? "text-cyan-200" : "text-white";
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="text-[11px] uppercase tracking-wider text-slate-500">{label}</div>
      <div className={`mt-2 font-display text-lg font-semibold tabular-nums ${color}`}>{value}</div>
    </div>
  );
}
