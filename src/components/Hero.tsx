import { ArrowRight, Check } from "lucide-react";
import { hero, site, whatsappIaUrl } from "@/content/site";
import { ButtonLink, Container } from "./ui";

function DashboardMock() {
  const bars = [35, 50, 42, 70, 55, 90];
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-line bg-surface p-4 text-[10px] text-muted shadow-2xl"
    >
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="ml-3">Panel de operación</span>
      </div>
      <div className="grid grid-cols-[28px_1fr] gap-3">
        <div className="flex flex-col items-center gap-3 pt-1">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`size-4 rounded ${i === 0 ? "bg-accent" : "bg-surface-2"}`} />
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-surface-2 p-3">
              Ventas
              <div className="mt-2 h-1.5 w-4/5 rounded bg-accent" />
            </div>
            <div className="rounded-lg bg-surface-2 p-3">
              Inventario
              <div className="mt-2 h-1.5 w-3/5 rounded bg-line" />
            </div>
          </div>
          <div className="rounded-lg bg-surface-2 p-3">
            Cobranzas
            <div className="mt-2 h-1.5 w-full rounded bg-line">
              <div className="h-full w-2/3 rounded bg-accent" />
            </div>
          </div>
          <div className="rounded-lg bg-surface-2 p-3">
            Ventas por semana
            <div className="mt-3 flex h-16 items-end gap-2">
              {bars.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t ${i === bars.length - 1 ? "bg-accent" : "bg-line"}`}
                />
              ))}
            </div>
          </div>
          <div className="space-y-2 rounded-lg bg-surface-2 p-3">
            Pedidos recientes
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent-soft" />
                <span className="h-1.5 flex-1 rounded bg-line" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div
      aria-hidden="true"
      className="w-64 rounded-2xl border border-line bg-bg p-3 text-[11px] shadow-2xl"
    >
      <div className="mb-3 flex items-center gap-2 border-b border-line pb-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-[#1c1c1c] font-[family-name:var(--font-logo)] text-[10px] font-semibold text-accent-soft ring-1 ring-accent-soft">
          G
        </span>
        <div className="leading-tight">
          <p className="font-medium">{site.name}</p>
          <p className="text-[9px] text-accent-soft">en línea</p>
        </div>
      </div>
      <div className="space-y-2">
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-accent p-2 text-white">
          Hola, ¿tienen disponible el modelo que vi en su catálogo?
        </p>
        <p className="w-fit max-w-[85%] rounded-lg rounded-tl-none bg-surface-2 p-2">
          ¡Hola! Sí, hay stock disponible. ¿Te envío el precio y las formas de pago?
        </p>
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-accent p-2 text-white">
          Sí, por favor. Quiero comprar hoy.
        </p>
        <p className="w-fit max-w-[85%] rounded-lg rounded-tl-none bg-surface-2 p-2">
          Listo. Registré tu pedido y lo coordino con nuestro almacén.
        </p>
      </div>
      <div className="mt-3 rounded-full border border-line px-3 py-1.5 text-muted">
        Escribe un mensaje
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="mb-6 inline-block rounded-full border border-accent/50 px-3 py-1 text-xs text-accent-soft">
            {hero.badge}
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contacto">
              {hero.cta} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={whatsappIaUrl} variant="outline" external>
              {hero.ctaWhatsapp}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {hero.checks.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <Check className="size-4 text-accent-soft" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-24 sm:pb-0 lg:pb-12">
          <DashboardMock />
          <div className="absolute -bottom-2 right-0 sm:-right-2 sm:bottom-[-2rem] lg:-right-6">
            <ChatMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
