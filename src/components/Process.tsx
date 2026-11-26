"use client";

import { useEffect, useRef, useState } from "react";
import { ClipboardList, CodeXml, Handshake, Search, type LucideIcon } from "lucide-react";
import { process } from "@/content/site";
import { Container, SectionLabel, SectionTitle } from "./ui";

// Un icono por paso, en el mismo orden que process.steps.
const stepIcons: LucideIcon[] = [Search, ClipboardList, CodeXml, Handshake];

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  // Avance de la línea: 0 = nada, steps.length - 1 = todos los pasos encendidos.
  const [progress, setProgress] = useState(0);
  const steps = process.steps;
  const last = steps.length - 1;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // Con "reducir movimiento" la línea se muestra completa, sin depender del scroll.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduced) {
        setProgress(last);
        return;
      }
      const r = list.getBoundingClientRect();
      const vh = window.innerHeight;
      // La línea empieza a llenarse cuando la lista entra por abajo (85 %)
      // y termina cuando su final pasa por el 55 % de la pantalla.
      const start = vh * 0.85;
      const end = vh * 0.55 - r.height;
      const t = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      setProgress(t * last);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [last]);

  return (
    <section id="metodologia" className="border-t border-line py-20">
      <Container>
        <SectionLabel>{process.label}</SectionLabel>
        <SectionTitle>{process.title}</SectionTitle>

        <ol ref={listRef} className="mt-14 grid lg:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = stepIcons[i] ?? Search;
            const lit = progress >= i - 0.001;
            // Relleno del tramo que va de este paso al siguiente (0 a 1).
            const fill = Math.min(1, Math.max(0, progress - i));
            return (
              <li key={s.title} className="relative flex gap-5 pb-12 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:px-4 lg:pb-0 lg:text-center">
                {/* Tramo de línea hasta el siguiente paso */}
                {i < last && (
                  <>
                    {/* Vertical (móvil) */}
                    <span
                      aria-hidden="true"
                      className="absolute left-7 top-7 h-full w-0.5 -translate-x-1/2 bg-line lg:hidden"
                    >
                      <span
                        className="block h-full w-full origin-top bg-accent-soft"
                        style={{ scale: `1 ${fill}` }}
                      />
                    </span>
                    {/* Horizontal (escritorio) */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-7 hidden h-0.5 w-full -translate-y-1/2 bg-line lg:block"
                    >
                      <span
                        className="block h-full w-full origin-left bg-accent-soft"
                        style={{ scale: `${fill} 1` }}
                      />
                    </span>
                  </>
                )}

                {/* Nodo */}
                <span
                  aria-hidden="true"
                  className={`relative z-10 inline-flex size-14 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color,color,box-shadow] duration-300 ease-out ${
                    lit
                      ? "border-accent-soft bg-accent text-white shadow-[0_0_0_6px_rgb(200_88_28/0.15)]"
                      : "border-line bg-surface text-muted"
                  }`}
                >
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>

                {/* Texto */}
                <div className="pt-1.5 lg:pt-6">
                  <p
                    className={`text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                      lit ? "text-accent-soft" : "text-muted"
                    }`}
                  >
                    Paso {i + 1}
                  </p>
                  <h3 className="mt-2 flex flex-wrap items-center gap-2 text-lg font-semibold leading-snug lg:justify-center">
                    {s.title}
                    {i === 0 && (
                      <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent-soft">
                        {process.freeLabel}
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted lg:mx-auto lg:max-w-[16rem]">
                    {s.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
