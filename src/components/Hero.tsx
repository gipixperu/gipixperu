import { ArrowRight, Check, SendHorizontal } from "lucide-react";
import { hero, site, whatsappIaUrl } from "@/content/site";
import { Container, WhatsAppIcon } from "./ui";
import { HeroShowcase } from "./HeroShowcase";

// Retraso escalonado de la entrada (ver .hero-in en globals.css).
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

// Marca de GiPiX (misma que src/app/icon.svg) para el avatar del chat.
function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="32" fill="#1c1c1c" />
      <text
        x="32"
        y="41"
        textAnchor="middle"
        fontFamily="Poppins, Montserrat, Arial, sans-serif"
        fontWeight="700"
        fontSize="30"
        fill="#e07b45"
      >
        G
      </text>
      <rect x="22" y="47" width="20" height="3" fill="#e07b45" />
    </svg>
  );
}

function ChatMock() {
  return (
    <div
      aria-hidden="true"
      className="w-60 rounded-2xl border border-line bg-bg p-3 text-[13px] leading-snug shadow-2xl shadow-black/60"
    >
      <div className="mb-3 flex items-center gap-2 border-b border-line pb-2">
        <BrandMark className="size-7 ring-1 ring-accent-soft/60 rounded-full" />
        <div className="leading-tight">
          <p className="font-medium">{site.name}</p>
          <p className="flex items-center gap-1 text-xs text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400" /> en línea
          </p>
        </div>
      </div>
      <div className="space-y-2 py-3">
        {/* Secuencia: llega el mensaje, el agente "escribe" y responde (ver .chat-in en globals.css) */}
        <p
          className="chat-in ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-accent p-2 text-white"
          style={delay(1100)}
        >
          ¿Tienen torta de chocolate?
        </p>
        <p
          className="chat-in relative w-fit max-w-[85%] rounded-lg rounded-tl-none bg-surface-2 p-2"
          style={delay(1600)}
        >
          <span className="typing absolute left-2 top-2 flex gap-1">
            {[0, 150, 300].map((d) => (
              <span
                key={d}
                className="size-1.5 rounded-full bg-muted"
                style={{ animationDelay: `${1600 + d}ms` }}
              />
            ))}
          </span>
          <span className="chat-text">¡Sí, hay stock!</span>
        </p>
      </div>
      {/* Barra de escritura, como en WhatsApp */}
      <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
        <span className="flex-1 rounded-full bg-surface-2 px-3 py-1.5 text-xs text-muted">
          Escribe un mensaje…
        </span>
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
          <SendHorizontal className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  // Margen superior según la altura de la pantalla, para que todo el bloque de texto
  // (etiqueta, titular, botones y ✓) se vea en la primera pantalla.
  return (
    <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pt-[clamp(1.5rem,5vh,3.5rem)]">
      {/* Brillo naranja suave de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_75%_40%,rgb(200_88_28/0.16),transparent_70%),radial-gradient(ellipse_35%_40%_at_10%_10%,rgb(200_88_28/0.07),transparent_70%)]"
      />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-12">
        <div className="lg:pt-4">
          <p
            className="hero-in mb-6 inline-block rounded-full border border-accent/50 bg-accent/5 px-3 py-1 text-sm text-accent-soft"
            style={delay(0)}
          >
            {hero.badge}
          </p>
          <h1
            className="hero-in text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.25rem]"
            style={delay(80)}
          >
            {hero.title}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-base text-muted sm:text-lg" style={delay(160)}>
            {hero.subtitle}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={delay(240)}>
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-medium text-white transition-[background-color,scale] duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              {hero.cta}
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={whatsappIaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-6 py-3.5 text-base font-medium text-fg transition-[border-color,color,scale] duration-150 hover:border-accent-soft hover:text-accent-soft active:scale-[0.97]"
            >
              <WhatsAppIcon className="size-[18px] text-[#25D366]" />
              {hero.ctaWhatsapp}
              <span className="sr-only"> (se abre WhatsApp)</span>
            </a>
          </div>
          <ul
            className="hero-in mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted"
            style={delay(320)}
          >
            {hero.checks.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <Check className="size-4 text-accent-soft" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Maqueta: el chat queda abajo a la izquierda para no chocar con el botón de WhatsApp.
            Desde 1360 px hay espacio para sacarlo más hacia el texto sin pisarlo. */}
        <div className="hero-in relative pb-55 sm:pb-47 sm:pl-12 lg:pb-0" style={delay(200)}>
          <HeroShowcase />
          <div className="absolute bottom-0 left-2 sm:left-0 lg:-bottom-19 lg:-left-8 min-[85rem]:-left-24">
            <ChatMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
