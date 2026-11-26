import { ArrowRight, Check, TrendingUp } from "lucide-react";
import { hero, site, whatsappIaUrl } from "@/content/site";
import { Container } from "./ui";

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

// Maqueta decorativa del panel (datos de ejemplo, no reales).
function DashboardMock() {
  const week = [
    { d: "L", v: 42 },
    { d: "M", v: 58 },
    { d: "M", v: 50 },
    { d: "J", v: 74 },
    { d: "V", v: 66 },
    { d: "S", v: 92 },
  ];
  const orders = [
    { id: "#1042", who: "Comercial Rivera", amount: "S/ 1,250", status: "Pagado", ok: true },
    { id: "#1041", who: "Ferretería El Sol", amount: "S/ 860", status: "Pendiente", ok: false },
    { id: "#1040", who: "Distribuidora Andina", amount: "S/ 2,140", status: "Pagado", ok: true },
  ];
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-line bg-surface p-4 text-xs text-muted shadow-2xl shadow-black/50 sm:p-5"
    >
      <div className="mb-4 flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-3 text-fg/80">Panel de operación</span>
        <span className="ml-auto rounded-full bg-surface-2 px-2 py-0.5 text-[11px]">Hoy</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-surface-2 p-3">
          Ventas del mes
          <p className="mt-1 text-base font-semibold text-fg">S/ 48,250</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-emerald-400">
            <TrendingUp className="size-3" /> +12%
          </p>
        </div>
        <div className="rounded-xl bg-surface-2 p-3">
          Inventario
          <p className="mt-1 text-base font-semibold text-fg">1,284</p>
          <p className="mt-0.5 text-[11px]">productos</p>
        </div>
        <div className="rounded-xl bg-surface-2 p-3">
          Por cobrar
          <p className="mt-1 text-base font-semibold text-fg">S/ 9,800</p>
          <div className="mt-1.5 h-1.5 rounded-full bg-line">
            <div className="h-full w-2/3 rounded-full bg-accent-soft" />
          </div>
        </div>
      </div>

      <div className="mt-2.5 rounded-xl bg-surface-2 p-3">
        Ventas por día
        <div className="mt-3 flex h-20 items-end justify-between gap-2">
          {week.map((b, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span
                className={`w-full max-w-6 rounded-t ${i === week.length - 1 ? "bg-accent" : "bg-line"}`}
                style={{ height: `${b.v}%` }}
              />
              <span className="text-[10px]">{b.d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 rounded-xl bg-surface-2 p-3">
        Pedidos recientes
        <ul className="mt-2 divide-y divide-line">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center gap-3 py-1.5">
              <span className="text-fg/60">{o.id}</span>
              <span className="flex-1 truncate text-fg/90">{o.who}</span>
              <span className="text-fg/90">{o.amount}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
                  o.ok ? "bg-emerald-500/15 text-emerald-400" : "bg-accent/15 text-accent-soft"
                }`}
              >
                {o.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div
      aria-hidden="true"
      className="w-60 rounded-2xl border border-line bg-bg p-3 text-[11.5px] leading-snug shadow-2xl shadow-black/60"
    >
      <div className="mb-3 flex items-center gap-2 border-b border-line pb-2">
        <BrandMark className="size-7 ring-1 ring-accent-soft/60 rounded-full" />
        <div className="leading-tight">
          <p className="font-medium">{site.name}</p>
          <p className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400" /> en línea
          </p>
        </div>
      </div>
      <div className="space-y-2">
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-accent p-2 text-white">
          Hola, ¿tienen disponible el modelo que vi en su catálogo?
        </p>
        <p className="w-fit max-w-[85%] rounded-lg rounded-tl-none bg-surface-2 p-2">
          ¡Hola! Sí, hay stock. ¿Te envío el precio y las formas de pago?
        </p>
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
            className="hero-in mb-6 inline-block rounded-full border border-accent/50 bg-accent/5 px-3 py-1 text-xs text-accent-soft"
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
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-[background-color,scale] duration-150 hover:bg-accent-hover active:scale-[0.97]"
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
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-fg transition-[border-color,color,scale] duration-150 hover:border-accent-soft hover:text-accent-soft active:scale-[0.97]"
            >
              {hero.ctaWhatsapp}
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

        {/* Maqueta: el chat queda abajo a la izquierda para no chocar con el botón de WhatsApp */}
        <div className="hero-in relative pb-36 sm:pb-28 sm:pl-12" style={delay(200)}>
          <DashboardMock />
          <div className="absolute bottom-0 left-2 sm:left-0 lg:-left-8">
            <ChatMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
