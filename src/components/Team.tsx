import Image from "next/image";
import { ArrowUpRight, Check, GraduationCap } from "lucide-react";
import { team } from "@/content/site";
import { Container, LinkedInIcon, SectionLabel, SectionTitle, revealDelay } from "./ui";

type Member = (typeof team.members)[number];

// Perfil profesional resumido: foto, cargo, formación, logros y especialidades.
// El detalle completo queda en LinkedIn.
function MemberCard({ m }: { m: Member }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7">
      <div className="flex items-center gap-4">
        <span className="size-20 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/40 transition-[box-shadow] duration-300 group-hover:shadow-[0_0_18px_rgb(200_88_28/0.45)] group-hover:ring-accent">
          <Image
            src={m.photo}
            alt={`Foto de ${m.name}`}
            width={m.width}
            height={m.height}
            sizes="160px"
            className="size-full object-cover"
            style={{ transform: `scale(${m.zoom})`, transformOrigin: m.focus }}
          />
        </span>
        <div>
          <h3 className="text-xl font-semibold">{m.name}</h3>
          <p className="mt-1 text-sm text-accent-soft">{m.role}</p>
        </div>
      </div>

      <p className="mt-6 flex items-center gap-2.5 text-[15px] text-fg/90">
        <GraduationCap className="size-5 shrink-0 text-accent-soft" aria-hidden="true" />
        {m.education}
      </p>

      <ul className="mt-4 space-y-2.5">
        {m.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
            <Check className="mt-1 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Especialidades">
        {m.skills.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
            {s}
          </li>
        ))}
      </ul>

      <a
        href={m.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[15px] font-medium text-fg transition-colors hover:text-accent-soft"
      >
        <LinkedInIcon className="size-4" />
        Ver perfil en LinkedIn
        <ArrowUpRight
          className="size-4 transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          aria-hidden="true"
        />
        <span className="sr-only">: {m.name} (se abre en otra pestaña)</span>
      </a>
    </article>
  );
}

export function Team() {
  return (
    <section id="nosotros" className="border-t border-line py-14 sm:py-16">
      <Container>
        <div className="reveal">
          <SectionLabel>{team.label}</SectionLabel>
          <SectionTitle>{team.title}</SectionTitle>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {team.members.map((m, i) => (
            <li key={m.name} className="reveal" style={revealDelay(60 + i * 80)}>
              <MemberCard m={m} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
