"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cake,
  CakeSlice,
  Check,
  Cookie,
  Croissant,
  Lock,
  Search,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

// Vitrina del Hero: un navegador que recorre web → tienda → sistema, como el titular.
// Cada escena se "arma" por partes al aparecer (clases .build* en globals.css,
// con --i como orden). Todos los datos son de ejemplo, no reales.

const SCENE_MS = 4500;

const scenes = [
  { label: "Web", url: "dulcearoma.pe" },
  { label: "Tienda", url: "dulcearoma.pe/tienda" },
  { label: "Sistema", url: "dulcearoma.pe/panel" },
];

// Orden de aparición dentro de la escena.
const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

function WebScene() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-surface-2">
      <div className="build flex items-center gap-3 border-b border-line px-3 py-2" style={i(0)}>
        <span className="flex items-center gap-1.5 font-semibold text-fg">
          <Cake className="size-4 text-accent-soft" /> Dulce Aroma
        </span>
        <span className="ml-auto hidden gap-3 text-xs sm:flex">
          <span>Tortas</span>
          <span>Pedidos</span>
          <span>Contacto</span>
        </span>
        <span className="ml-auto rounded-full bg-accent px-2.5 py-0.5 text-xs text-white sm:ml-0">
          Pedir
        </span>
      </div>

      <div className="grid flex-1 grid-cols-[1.4fr_1fr] items-center gap-4 p-3.5 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="build text-xs text-accent-soft" style={i(1)}>
            Pastelería artesanal
          </p>
          <p className="build mt-1 text-lg font-semibold leading-tight text-fg" style={i(2)}>
            Tortas hechas para tus mejores momentos
          </p>
          <p className="build mt-2 text-xs" style={i(3)}>
            Pide con 24 h de anticipación y te la llevamos a casa.
          </p>
          <div className="build mt-3 flex gap-2 text-xs" style={i(4)}>
            <span className="whitespace-nowrap rounded-md bg-accent px-2.5 py-1 text-white">Hacer pedido</span>
            <span className="whitespace-nowrap rounded-md border border-line px-2.5 py-1 text-fg/80">Ver catálogo</span>
          </div>
        </div>
        <div
          className="build flex aspect-square items-center justify-center rounded-lg bg-[linear-gradient(135deg,rgb(200_88_28/0.45),rgb(232_134_77/0.12))] sm:aspect-[4/3]"
          style={i(3)}
        >
          <CakeSlice className="size-10 text-white/85 sm:size-14" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

function StoreScene() {
  const products = [
    // El agregado va a la derecha: el chat del Hero tapa la esquina inferior izquierda.
    { icon: Croissant, name: "Croissants x6", price: "S/ 24.00", added: false },
    { icon: Cookie, name: "Galletas surtidas", price: "S/ 18.50", added: false },
    { icon: Cake, name: "Torta de chocolate", price: "S/ 89.90", added: true },
  ];
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-surface-2">
      <div className="build flex items-center gap-2 border-b border-line p-3" style={i(0)}>
        <span className="flex flex-1 items-center gap-2 rounded-md bg-surface px-2.5 py-1.5 text-xs">
          <Search className="size-3.5" /> Buscar productos…
        </span>
        <span className="relative inline-flex size-8 items-center justify-center rounded-md bg-surface text-fg">
          <ShoppingCart className="size-4" />
          <span
            className="build-pop absolute -right-1.5 -top-1.5 inline-flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-white"
            style={i(6)}
          >
            1
          </span>
        </span>
      </div>

      <div className="build flex items-baseline justify-between px-3 pt-3" style={i(1)}>
        <span className="font-semibold text-fg">Más pedidos</span>
        <span className="text-xs">12 productos</span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-2 p-3 pt-2.5">
        {products.map((p, n) => (
          <div key={p.name} className="build flex flex-col rounded-lg bg-surface p-2" style={i(2 + n)}>
            <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-[linear-gradient(135deg,rgb(200_88_28/0.35),rgb(232_134_77/0.08))]">
              <p.icon className="size-7 text-white/85" strokeWidth={1.5} />
            </div>
            <p className="mt-2 text-xs leading-tight text-fg/90">{p.name}</p>
            <p className="mb-2 mt-0.5 text-xs font-semibold text-fg">{p.price}</p>
            <span
              className={`mt-auto flex items-center justify-center gap-1 rounded-md py-1 text-[11px] ${
                p.added ? "bg-emerald-500/15 text-emerald-400" : "bg-accent text-white"
              }`}
            >
              {p.added ? (
                <>
                  <Check className="size-3" /> Agregado
                </>
              ) : (
                "Agregar"
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemScene() {
  const week = [42, 58, 50, 74, 66, 92];
  const days = ["L", "M", "M", "J", "V", "S"];
  const orders = [
    { id: "#1042", who: "Comercial Rivera", amount: "S/ 1,250", status: "Pagado", ok: true },
    { id: "#1041", who: "Ferretería El Sol", amount: "S/ 860", status: "Pendiente", ok: false },
  ];
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-2.5">
        <div className="build rounded-xl bg-surface-2 p-3" style={i(0)}>
          Ventas
          <p className="mt-1 text-base font-semibold text-fg">S/ 48,250</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-emerald-400">
            <TrendingUp className="size-3" /> +12%
          </p>
        </div>
        <div className="build rounded-xl bg-surface-2 p-3" style={i(1)}>
          Inventario
          <p className="mt-1 text-base font-semibold text-fg">1,284</p>
          <p className="mt-0.5 text-xs">productos</p>
        </div>
        <div className="build rounded-xl bg-surface-2 p-3" style={i(2)}>
          Por cobrar
          <p className="mt-1 text-base font-semibold text-fg">S/ 9,800</p>
          <div className="mt-1.5 h-1.5 rounded-full bg-line">
            <div className="build-x h-full w-2/3 rounded-full bg-accent-soft" style={i(4)} />
          </div>
        </div>
      </div>

      <div className="build rounded-xl bg-surface-2 p-3" style={i(3)}>
        Ventas por día
        <div className="mt-2.5 flex h-16 items-end justify-between gap-2">
          {week.map((v, n) => (
            <div key={n} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span
                className={`build-y w-full max-w-6 rounded-t ${n === week.length - 1 ? "bg-accent" : "bg-line"}`}
                style={{ height: `${v}%`, ...i(4 + n * 0.5) }}
              />
              <span className="text-xs">{days[n]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-surface-2 p-3">
        <span className="build block" style={i(5)}>
          Pedidos recientes
        </span>
        <ul className="mt-2 divide-y divide-line">
          {orders.map((o, n) => (
            <li key={o.id} className="build flex items-center gap-3 py-1.5" style={i(6 + n * 0.5)}>
              <span className="text-fg/60">{o.id}</span>
              <span className="flex-1 truncate text-fg/90">{o.who}</span>
              <span className="text-fg/90">{o.amount}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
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

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  // La primera escena espera a que termine la entrada del Hero; las siguientes, a que
  // se desvanezca la anterior.
  const [first, setFirst] = useState(true);
  // Rotación automática: se pausa con el mouse encima, con foco en las pestañas,
  // fuera de pantalla o con la pestaña del navegador oculta.
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Con "reducir movimiento" no rota sola: se cambia con las pestañas.
  const [auto, setAuto] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAuto(!mq.matches);
    sync();
    mq.addEventListener("change", sync);

    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    if (rootRef.current) io.observe(rootRef.current);

    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
    };
  }, []);

  function go(n: number) {
    setFirst(false);
    setActive((n + scenes.length) % scenes.length);
  }

  function onProgressEnd() {
    // Con "reducir movimiento" la animación dura ~0 ms: no debe avanzar sola.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    go(active + 1);
  }

  const paused = hover || focus || offscreen || hidden;

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      className="rounded-2xl border border-line bg-surface p-3 text-[13px] text-muted shadow-2xl shadow-black/50 sm:p-4"
    >
      <div aria-hidden="true" className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-surface-2 px-2.5 py-1 text-xs text-fg/70">
          <Lock className="size-3 shrink-0" />
          <span key={active} className="scene-url truncate">
            {scenes[active].url}
          </span>
        </span>
      </div>

      <div
        role="group"
        aria-label="Ejemplos de lo que construimos"
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="mt-2.5 grid grid-cols-3 gap-2"
      >
        {scenes.map((s, n) => {
          const on = n === active;
          return (
            <button
              key={s.label}
              type="button"
              aria-pressed={on}
              onClick={() => go(n)}
              className={`flex flex-col gap-1.5 text-left text-xs font-medium transition-colors duration-200 ${
                on ? "text-fg" : "hover:text-fg"
              }`}
            >
              {s.label}
              <span className="block h-0.5 overflow-hidden rounded-full bg-line">
                {on && (
                  <span
                    // La key reinicia la barra en cada escena.
                    key={active}
                    onAnimationEnd={onProgressEnd}
                    className={`block h-full rounded-full bg-accent-soft ${auto ? "scene-progress" : ""}`}
                    style={{
                      animationDuration: `${SCENE_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="mt-2.5 grid"
        style={{ "--base": first ? "550ms" : "200ms" } as React.CSSProperties}
      >
        {[WebScene, StoreScene, SystemScene].map((Scene, n) => (
          <div key={n} className={`scene ${n === active ? "is-active" : ""}`}>
            <Scene />
          </div>
        ))}
      </div>
    </div>
  );
}
