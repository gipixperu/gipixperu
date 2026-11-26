import Image from "next/image";
import { ArrowRight, ArrowUpRight, Lightbulb } from "lucide-react";
import { comparison, cases, problem, services } from "@/content/site";
import { Container, Icon, SectionLabel, SectionTitle } from "./ui";

export function Problem() {
  return (
    <section className="border-t border-line py-20">
      <Container>
        <SectionLabel>{problem.label}</SectionLabel>
        <SectionTitle className="max-w-2xl">{problem.title}</SectionTitle>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {problem.items.map((it) => (
            <article
              key={it.title}
              className="flex gap-5 rounded-xl border border-line bg-surface p-6 sm:p-7"
            >
              {/* Tono rojizo apagado: el naranja queda para las soluciones */}
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-300/80 ring-1 ring-red-400/15">
                <Icon name={it.icon} className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center">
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
      </Container>
    </section>
  );
}

function ServiceIcon({ name, large }: { name: string; large?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-soft ring-1 ring-accent/25 ${
        large ? "size-14" : "size-12"
      }`}
    >
      <Icon name={name} className={large ? "size-7" : "size-6"} />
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

function ServiceTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line bg-bg/50 px-3 py-1 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

// Maqueta decorativa de un panel ERP (sin datos reales).
function ErpMock() {
  const bars = [40, 62, 48, 75, 58, 88, 70];
  return (
    <div
      aria-hidden="true"
      className="mt-8 flex flex-1 flex-col overflow-hidden rounded-xl border border-line bg-bg/70 p-4 text-[11px] text-muted"
    >
      <div className="grid grid-cols-3 gap-3">
        {["Ventas", "Inventario", "Cobranzas"].map((k, i) => (
          <div key={k} className="rounded-lg bg-surface-2 p-3">
            {k}
            <div className="mt-2 h-1.5 rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent-soft"
                style={{ width: `${[78, 55, 66][i]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex min-h-24 flex-1 items-end justify-around gap-2 rounded-lg bg-surface-2 px-4 pb-3 pt-6">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`w-full max-w-7 rounded-t-md ${i === bars.length - 2 ? "bg-accent" : "bg-line"}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Services() {
  const [main, ...rest] = services.items;
  const secondary = rest.slice(0, 2);
  const custom = rest[2];
  // "¿Shopify... cortos? Creamos desde cero..." → pregunta + respuesta.
  const qEnd = custom ? custom.text.indexOf("?") + 1 : 0;
  const customQuestion = custom && qEnd > 0 ? custom.text.slice(0, qEnd) : custom?.title;
  const customAnswer = custom && qEnd > 0 ? custom.text.slice(qEnd).trim() : custom?.text;

  return (
    <section id="servicios" className="border-t border-line py-20">
      <Container>
        <SectionLabel>{services.label}</SectionLabel>
        <SectionTitle className="max-w-2xl">{services.title}</SectionTitle>
        <p className="mt-4 max-w-xl text-muted">{services.subtitle}</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {/* Servicio principal: tarjeta grande */}
          <article className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/50 sm:p-9 lg:col-span-2 lg:row-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgb(200_88_28/0.12),transparent_70%)]"
            />
            <div className="relative flex flex-1 flex-col">
              <ServiceIcon name={main.icon} large />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{main.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">{main.text}</p>
              <ServiceTags tags={main.tags} />
              <ErpMock />
              {main.link && <ServiceLink {...main.link} />}
            </div>
          </article>

          {/* Servicios secundarios: tarjetas medianas */}
          {secondary.map((it) => (
            <article
              key={it.id}
              className="flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/50"
            >
              <ServiceIcon name={it.icon} />
              <h3 className="mt-5 text-lg font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
              <ServiceTags tags={it.tags} />
              {it.link && (
                <div className="mt-auto">
                  <ServiceLink {...it.link} />
                </div>
              )}
            </article>
          ))}

          {/* Desarrollos personalizados: franja de llamada a la acción */}
          {custom && (
            <article className="relative overflow-hidden rounded-2xl border border-accent/30 bg-accent/[0.07] p-7 sm:p-9 lg:col-span-3">
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                  <ServiceIcon name={custom.icon} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
                      {custom.title}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{customQuestion}</h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{customAnswer}</p>
                  </div>
                </div>
                <a
                  href="#contacto"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-[background-color,scale] duration-150 hover:bg-accent-hover active:scale-[0.97] md:self-center"
                >
                  {services.customCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          )}
        </div>
      </Container>
    </section>
  );
}

function CrossMark() {
  return (
    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-2">
      <Icon name="x" className="size-3 text-muted" />
    </span>
  );
}

function CheckMark() {
  return (
    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/20">
      <Icon name="check" className="size-3 text-accent-soft" />
    </span>
  );
}

export function Comparison() {
  const { generic, custom, rows } = comparison;
  const last = rows.length - 1;
  // Columna "a medida" resaltada de arriba abajo.
  const customCol = "border-x border-accent/35 bg-accent/[0.07]";

  return (
    <section className="border-t border-line py-20">
      <Container>
        <SectionLabel>{comparison.label}</SectionLabel>
        <SectionTitle className="max-w-3xl">{comparison.title}</SectionTitle>

        {/* Escritorio: tabla enfrentada por filas */}
        <table className="mt-12 hidden w-full border-separate border-spacing-0 text-left md:table">
          <thead>
            <tr>
              <th scope="col" className="w-44 align-bottom pb-5 pl-3 pr-6 lg:w-52">
                <span className="sr-only">{comparison.aspectLabel}</span>
              </th>
              <th scope="col" className="align-bottom px-6 pb-5 font-normal">
                <span className="block text-lg font-semibold text-fg/80">{generic.title}</span>
                <span className="mt-1 block text-xs text-muted">{generic.subtitle}</span>
              </th>
              <th
                scope="col"
                className={`${customCol} rounded-t-2xl border-t px-6 pb-5 pt-6 align-bottom font-normal`}
              >
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  ★ {comparison.recommended}
                </span>
                <span className="block text-lg font-semibold">{custom.title}</span>
                <span className="mt-1 block text-xs text-accent-soft">{custom.subtitle}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.aspect} className="group">
                <th
                  scope="row"
                  className="rounded-l-xl border-t border-line py-5 pl-3 pr-6 align-top text-xs font-medium uppercase leading-6 tracking-[0.18em] text-muted transition-colors duration-200 group-hover:bg-surface group-hover:text-fg"
                >
                  {r.aspect}
                </th>
                <td className="border-t border-line px-6 py-5 align-top text-sm leading-6 text-muted transition-colors duration-200 group-hover:bg-surface">
                  <span className="flex gap-3">
                    <CrossMark />
                    {r.generic}
                  </span>
                </td>
                <td
                  className={`${customCol} border-t border-t-accent/20 px-6 py-5 align-top text-sm leading-6 transition-colors duration-200 group-hover:bg-accent/[0.14] ${
                    i === last ? "rounded-b-2xl border-b" : ""
                  }`}
                >
                  <span className="flex gap-3">
                    <CheckMark />
                    {r.custom}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Móvil: una tarjeta por aspecto */}
        <ul className="mt-10 space-y-3 md:hidden">
          {rows.map((r) => (
            <li key={r.aspect} className="rounded-xl border border-line bg-surface p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{r.aspect}</p>
              <p className="mt-4 flex gap-3 text-sm text-muted">
                <span className="sr-only">{generic.title}:</span>
                <CrossMark />
                {r.generic}
              </p>
              <p className="mt-3 flex gap-3 rounded-lg border border-accent/30 bg-accent/[0.07] p-3 text-sm">
                <span className="sr-only">{custom.title}:</span>
                <CheckMark />
                {r.custom}
              </p>
            </li>
          ))}
        </ul>

        {/* Nota honesta, destacada y con salida al diagnóstico */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15">
            <Lightbulb className="size-5 text-accent-soft" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {comparison.note}{" "}
            <a
              href="#contacto"
              className="group inline font-medium text-fg underline decoration-accent-soft/40 underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent-soft"
            >
              {comparison.noteCta}
              <ArrowRight
                className="ml-1 inline size-4 align-[-3px] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}

export function UseCases() {
  return (
    <section id="casos" className="border-t border-line py-20">
      <Container>
        <SectionLabel>{cases.label}</SectionLabel>
        <SectionTitle>{cases.title}</SectionTitle>
        <p className="mt-4 max-w-xl text-muted">{cases.subtitle}</p>

        <div className="mt-14 space-y-20 lg:space-y-28">
          {cases.items.map((c, i) => {
            const reversed = i % 2 === 1;
            const host = new URL(c.url).host;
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
                  target="_blank"
                  rel="noopener noreferrer"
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
                  <span className="text-sm font-semibold tabular-nums text-accent-soft/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{c.title}</h3>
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
                  <p className="mt-6 text-sm leading-relaxed text-muted">
                    <strong className="font-medium text-fg">Antes:</strong> {c.before}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    <strong className="font-medium text-fg">Con tu sistema:</strong> {c.after}
                  </p>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-7 inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-[border-color,color,scale] duration-150 hover:border-accent-soft hover:text-accent-soft active:scale-[0.97]"
                  >
                    {cases.demoCta}
                    <span className="sr-only">: {c.title}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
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
