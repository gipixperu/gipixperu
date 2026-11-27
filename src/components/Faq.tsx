"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import { faq, whatsappUrl } from "@/content/site";
import { Container, SectionLabel, SectionTitle, revealDelay } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas" className="border-t border-line py-14 sm:py-16">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        {/* Columna izquierda: título y salida a WhatsApp (fija al bajar en escritorio) */}
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{faq.label}</SectionLabel>
          <SectionTitle>{faq.title}</SectionTitle>

          <div className="mt-8 border-t border-line pt-6 lg:mt-10">
            <p className="font-medium">{faq.helpTitle}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent-soft"
            >
              <MessageCircle className="size-4 text-accent-soft" aria-hidden="true" />
              {faq.helpCta}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Columna derecha: lista numerada */}
        <ol className="reveal border-t border-line" style={revealDelay(100)}>
          {faq.items.map((it, i) => {
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");
            return (
              <li key={it.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-baseline gap-5 py-6 text-left sm:gap-8"
                  >
                    <span
                      className={`w-8 shrink-0 text-base font-semibold tabular-nums transition-colors duration-200 sm:text-lg ${
                        isOpen ? "text-accent-soft" : "text-accent-soft/40 group-hover:text-accent-soft/70"
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`flex-1 text-base font-semibold transition-colors duration-200 sm:text-lg ${
                        isOpen ? "text-fg" : "text-fg/80 group-hover:text-fg"
                      }`}
                    >
                      {it.q}
                    </span>
                    <span
                      className={`inline-flex size-8 shrink-0 items-center justify-center self-center rounded-full border transition-[border-color,background-color,color] duration-200 ${
                        isOpen
                          ? "border-accent-soft/50 bg-accent/15 text-accent-soft"
                          : "border-line text-muted group-hover:border-accent-soft/40 group-hover:text-accent-soft"
                      }`}
                    >
                      <Plus
                        className={`size-4 transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-13 pr-12 text-base leading-relaxed text-muted sm:pl-16">
                      {it.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
