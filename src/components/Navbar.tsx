"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { ButtonLink, Container, Logo } from "./ui";

// Altura de referencia (px desde arriba) para decidir qué sección está "activa".
const ACTIVE_LINE = 120;
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const indicatorShown = useRef(false);

  // Scroll: borde inferior y sección activa.
  useEffect(() => {
    const sections = nav
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const current = sections.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= ACTIVE_LINE && r.bottom > ACTIVE_LINE;
      });
      setActive(current ? `#${current.id}` : null);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Indicador deslizante: se mueve por DOM, sin re-render.
  useEffect(() => {
    const bar = indicatorRef.current;
    if (!bar) return;

    const place = (animate: boolean) => {
      const link = active ? linkRefs.current[active] : null;
      if (!link) {
        bar.style.opacity = "0";
        indicatorShown.current = false;
        return;
      }
      // Si estaba oculto, aparece en su sitio en lugar de llegar volando.
      const slide = animate && indicatorShown.current;
      bar.style.transition = slide
        ? `transform 250ms ${EASE_OUT}, width 250ms ${EASE_OUT}, opacity 200ms ease-out`
        : "opacity 200ms ease-out";
      bar.style.width = `${link.offsetWidth}px`;
      bar.style.transform = `translateX(${link.offsetLeft}px)`;
      bar.style.opacity = "1";
      indicatorShown.current = true;
    };

    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // Menú móvil: Escape, clic fuera, bloqueo de scroll y cierre al pasar a escritorio.
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b bg-bg/90 backdrop-blur transition-colors duration-300 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#" aria-label={`${site.name}, ir al inicio`} className="whitespace-nowrap">
          <Logo className="text-[28px] md:text-[26px] lg:text-[28px]" />
        </a>

        <nav aria-label="Principal" className="relative hidden h-full items-center gap-6 md:flex lg:gap-8">
          {nav.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                ref={(el) => {
                  linkRefs.current[l.href] = el;
                }}
                href={l.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex h-full items-center text-base transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-line after:transition-transform after:duration-200 after:ease-out ${
                  isActive ? "text-fg" : "text-muted hover:text-fg hover:after:scale-x-100"
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-0 h-0.5 w-0 rounded-full bg-accent-soft opacity-0"
          />
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="#contacto"
            className="group max-sm:!hidden !py-2 !text-[15px] !transition-[background-color,transform] !duration-150 active:scale-[0.97]"
          >
            Agenda tu diagnóstico
            <ArrowRight
              aria-hidden="true"
              className="-mr-1 size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            />
          </ButtonLink>
          <button
            type="button"
            className="relative inline-flex size-10 items-center justify-center rounded-lg border border-line transition-transform duration-150 active:scale-95 md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu
              aria-hidden="true"
              className={`absolute size-5 transition-[transform,opacity] duration-200 ease-out ${
                open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute size-5 transition-[transform,opacity] duration-200 ease-out ${
                open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
              }`}
            />
          </button>
        </div>
      </Container>

      <nav
        id="menu-movil"
        aria-label="Móvil"
        inert={!open}
        className={`grid bg-bg transition-[grid-template-rows,opacity] ease-out md:hidden ${
          open ? "grid-rows-[1fr] opacity-100 duration-250" : "grid-rows-[0fr] opacity-0 duration-200"
        }`}
      >
        <div className="overflow-hidden">
          <Container className="flex flex-col border-t border-line py-3">
            {nav.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.href ? "location" : undefined}
                style={{ transitionDelay: open ? `${60 + i * 30}ms` : "0ms" }}
                className={`py-3 text-[17px] transition-[color,opacity,transform] duration-200 ease-out hover:text-fg ${
                  active === l.href ? "text-fg" : "text-muted"
                } ${open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
              >
                {l.label}
              </a>
            ))}
            <div
              style={{ transitionDelay: open ? `${60 + nav.length * 30}ms` : "0ms" }}
              className={`mt-2 flex flex-col transition-[opacity,transform] duration-200 ease-out ${
                open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
              }`}
            >
              <ButtonLink
                href="#contacto"
                className="!transition-[background-color,transform] !duration-150 active:scale-[0.97]"
              >
                Agenda tu diagnóstico
              </ButtonLink>
            </div>
          </Container>
        </div>
      </nav>
    </header>
  );
}
