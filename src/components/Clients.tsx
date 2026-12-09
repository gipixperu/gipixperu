import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { clients } from "@/content/site";
import { Container, SectionLabel, SectionTitle, revealDelay } from "./ui";

type Client = (typeof clients.items)[number];

// Logos en blanco: así se leen igual sobre el fondo oscuro,
// sin importar el color original de cada marca.
function ClientCard({ c }: { c: Client }) {
  const body = (
    <>
      <div className="flex h-28 items-center justify-center rounded-xl bg-surface-2 px-6">
        <Image
          src={c.logo}
          alt={c.name}
          width={c.width}
          height={c.height}
          className="max-h-14 w-auto max-w-full opacity-90 brightness-0 invert"
        />
      </div>
      <p className="mt-5 text-sm text-muted">{c.sector}</p>
      {c.work && <h3 className="mt-1 text-lg font-semibold">{c.work}</h3>}
      {c.href && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-medium text-fg transition-colors group-hover:text-accent-soft">
          {c.cta}
          <ArrowUpRight
            className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">: {c.name} (se abre en otra pestaña)</span>
        </span>
      )}
    </>
  );

  const card = "flex h-full flex-col rounded-2xl border border-line bg-surface p-5";
  return c.href ? (
    <a
      href={c.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${card} transition-colors duration-300 hover:border-accent/50`}
    >
      {body}
    </a>
  ) : (
    <div className={card}>{body}</div>
  );
}

export function Clients() {
  return (
    <section id="clientes" className="border-t border-line py-14 sm:py-16">
      <Container>
        <div className="reveal">
          <SectionLabel>{clients.label}</SectionLabel>
          <SectionTitle>{clients.title}</SectionTitle>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {clients.items.map((c, i) => (
            <li key={c.name} className="reveal" style={revealDelay(60 + i * 60)}>
              <ClientCard c={c} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
