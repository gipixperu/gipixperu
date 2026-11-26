import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cases, problem, services, site } from "@/content/site";
import { Container, Icon, SectionLabel, SectionTitle } from "./ui";

export function Problem() {
  return (
    <section className="border-t border-line py-14 sm:py-16">
      {/* Lista editorial (mismo esquema que FAQ): se distingue de las tarjetas de Servicios */}
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{problem.label}</SectionLabel>
          <SectionTitle>{problem.title}</SectionTitle>
          <p className="mt-6 lg:mt-8">
            <span className="text-muted">{problem.bridge}</span>{" "}
            <a
              href="#servicios"
              className="group inline-flex items-center gap-1.5 font-medium text-fg transition-colors hover:text-accent-soft"
            >
              {problem.bridgeCta}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {problem.items.map((it) => (
            <li key={it.title} className="flex gap-5 py-6 sm:gap-6">
              {/* Tono rojizo apagado: el naranja queda para las soluciones */}
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-300/80 ring-1 ring-red-400/15">
                <Icon name={it.icon} className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{it.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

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
      className="group/link mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent-soft"
    >
      {label}
      <ArrowRight
        className="size-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export function Services() {
  return (
    <section id="servicios" className="border-t border-line py-14 sm:py-16">
      <Container>
        <SectionLabel>{services.label}</SectionLabel>
        <SectionTitle className="max-w-2xl">{services.title}</SectionTitle>

        {/* Un bloque por grupo, con las mismas tarjetas de siempre */}
        <div className="mt-10 space-y-10">
          {services.groups.map((g) => (
            <div key={g.name}>
              <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
                {g.name}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it) => (
                  <article
                    key={it.id}
                    className="flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/50"
                  >
                    <ServiceIcon name={it.icon} />
                    <h4 className="mt-5 text-lg font-semibold">{it.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
                    {it.link && (
                      <div className="mt-auto">
                        <ServiceLink {...it.link} />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function UseCases() {
  return (
    <section id="casos" className="border-t border-line py-14 sm:py-16">
      <Container>
        <SectionLabel>{cases.label}</SectionLabel>
        <SectionTitle>{cases.title}</SectionTitle>
        <p className="mt-4 max-w-xl text-balance leading-relaxed text-muted">{cases.subtitle}</p>

        <div className="mt-10 space-y-14 lg:space-y-20">
          {cases.items.map((c, i) => {
            const reversed = i % 2 === 1;
            // Demos propias (ruta relativa) se muestran bajo el dominio de la web.
            const host = c.url.startsWith("/") ? `${site.web}${c.url}` : new URL(c.url).host;
            const external = !c.url.startsWith("/");
            return (
              <article
                key={c.title}
                id={`caso-${c.slug}`}
                className={`grid scroll-mt-24 items-center gap-8 lg:gap-14 ${
                  reversed ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]"
                }`}
              >
                {/* Captura en marco de navegador */}
                <a
                  href={c.url}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`group block overflow-hidden rounded-xl border border-line bg-surface-2 shadow-2xl shadow-black/40 transition-[border-color,translate] duration-300 ease-out hover:-translate-y-1 hover:border-accent-soft/40 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
                    <span className="flex gap-1.5">
                      <span className="size-2.5 rounded-full bg-line" />
                      <span className="size-2.5 rounded-full bg-line" />
                      <span className="size-2.5 rounded-full bg-line" />
                    </span>
                    <span className="flex-1 truncate rounded-md bg-bg px-3 py-1 text-center text-[11px] text-muted">
                      {host}
                    </span>
                  </div>
                  <div className="overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      width={c.width}
                      height={c.height}
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </a>

                {/* Texto */}
                <div className={reversed ? "lg:order-1" : ""}>
                  <h3 className="text-2xl font-semibold tracking-tight">{c.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 leading-relaxed text-muted">
                    <strong className="font-medium text-fg">Antes:</strong> {c.before}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted">
                    <strong className="font-medium text-fg">Ahora:</strong> {c.after}
                  </p>
                  <a
                    href={c.url}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group mt-7 inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-[border-color,color,scale] duration-150 hover:border-accent-soft hover:text-accent-soft active:scale-[0.97]"
                  >
                    {cases.demoCta}
                    <span className="sr-only">: {c.title}</span>
                    {/* ↗ solo si abre en otra pestaña */}
                    {external ? (
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
