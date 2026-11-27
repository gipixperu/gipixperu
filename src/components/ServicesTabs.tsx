"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/site";
import { Icon } from "./ui";

function ServiceIcon({ name }: { name: string }) {
  return (
    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-soft ring-1 ring-accent/25">
      <Icon name={name} className="size-6" />
    </span>
  );
}

function ServiceLink({ label, href, external }: { label: string; href: string; external: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/link mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-fg transition-colors hover:text-accent-soft"
    >
      {label}
      <ArrowRight
        className="size-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

// Tarjeta de servicio. Las ocultas siguen ocupando espacio (para igualar alturas),
// pero no se ven, no se leen y no reciben foco.
function Card({
  hidden,
  enter,
  delay,
  children,
}: {
  hidden: boolean;
  enter: boolean;
  delay: number;
  children: ReactNode;
}) {
  return (
    <article
      aria-hidden={hidden || undefined}
      inert={hidden}
      style={enter ? { animationDelay: `${delay}ms` } : undefined}
      className={`col-start-1 row-start-1 flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/50 ${
        hidden ? "invisible" : ""
      } ${enter ? "tab-in" : ""}`}
    >
      {children}
    </article>
  );
}

// Un grupo de servicios a la vez; las pestañas cambian el grupo visible.
export function ServicesTabs() {
  const groups = services.groups;
  // "active" es la pestaña marcada (cambia al instante); "shown" es el grupo de
  // tarjetas visible, que cambia cuando termina de desvanecerse el anterior.
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  // La entrada de las tarjetas solo se anima al cambiar de pestaña, no al cargar.
  const [switched, setSwitched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const fadeOut = useRef<Animation | null>(null);

  function select(i: number, focus = false) {
    const next = (i + groups.length) % groups.length;
    if (focus) tabs.current[next]?.focus();
    if (next === active) return;
    setActive(next);

    const panel = panelRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!panel || reduced) {
      setShown(next);
      return;
    }

    // Si ya se estaba desvaneciendo (clics rápidos), solo cambia el destino.
    fadeOut.current?.cancel();
    const anim = panel.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 120,
      easing: "ease-in",
      fill: "forwards",
    });
    fadeOut.current = anim;
    anim.onfinish = () => {
      fadeOut.current = null;
      // Volvió al grupo que ya se ve: no habrá re-render, se restaura aquí.
      if (next === shown) {
        anim.cancel();
        return;
      }
      setShown(next);
      setSwitched(true);
    };
  }

  // Ya montado el grupo nuevo se quita el desvanecido: las tarjetas traen su propia entrada.
  useLayoutEffect(() => {
    panelRef.current?.getAnimations().forEach((a) => a.cancel());
  }, [shown]);

  // Teclado estándar de pestañas: flechas, Inicio y Fin.
  function onKeyDown(e: React.KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: groups.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], true);
  }

  // Las tarjetas de todos los grupos se apilan por posición (1.ª con 1.ª, etc.) en la
  // misma celda: cada hueco mide lo de su tarjeta más alta y así las tarjetas no
  // cambian de altura al cambiar de pestaña. Solo se ve la del grupo activo.
  const slots = Math.max(...groups.map((g) => g.items.length));

  return (
    <div className="reveal mt-10" style={{ "--d": "100ms" } as React.CSSProperties}>
      <div
        role="tablist"
        aria-label="Tipos de servicio"
        onKeyDown={onKeyDown}
        className="grid w-full grid-cols-3 gap-1 rounded-xl border border-line bg-surface p-1 sm:inline-grid sm:w-auto sm:grid-flow-col sm:auto-cols-auto sm:rounded-full"
      >
        {groups.map((g, i) => {
          const selected = i === active;
          return (
            <button
              key={g.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`servicios-tab-${i}`}
              aria-selected={selected}
              aria-controls="servicios-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`rounded-lg px-2 py-2 text-sm font-medium leading-tight transition-colors duration-200 sm:rounded-full sm:px-5 sm:text-[15px] ${
                selected ? "bg-accent text-white" : "text-muted hover:text-fg"
              }`}
            >
              {g.name}
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        id="servicios-panel"
        role="tabpanel"
        aria-labelledby={`servicios-tab-${shown}`}
        className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: slots }, (_, i) => (
          <div key={i} className="grid">
            {groups.map((g, gi) => {
              const it = g.items[i];
              if (!it) return null;
              const visible = gi === shown;
              return (
                <Card
                  key={it.id}
                  hidden={!visible}
                  enter={visible && switched}
                  delay={i * 50}
                >
                  <ServiceIcon name={it.icon} />
                  <h3 className="mt-5 text-lg font-semibold">{it.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{it.text}</p>
                  {it.link && (
                    <div className="mt-auto">
                      <ServiceLink {...it.link} />
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
