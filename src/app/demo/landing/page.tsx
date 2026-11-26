import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, Check, Clock, MapPin, MessageCircle, ShieldCheck, Smile, Sparkles, Star } from "lucide-react";

// Landing de demostración (negocio ficticio) para el caso de uso "Landing page".
export const metadata: Metadata = {
  title: "Clínica Dental Aurora · Demo de landing page",
  description: "Landing page de demostración creada por GiPiX para una clínica dental ficticia.",
  robots: { index: false, follow: false },
};

const services = [
  { icon: Sparkles, title: "Limpieza dental", text: "Profilaxis y destartraje en una sola cita.", price: "Desde S/ 80" },
  { icon: Smile, title: "Blanqueamiento", text: "Hasta 6 tonos más blanco, sin sensibilidad.", price: "Desde S/ 350" },
  { icon: ShieldCheck, title: "Ortodoncia", text: "Brackets y alineadores con evaluación incluida.", price: "Desde S/ 150 / mes" },
];

const reviews = [
  { name: "María G.", text: "Me atendieron el mismo día y sin dolor. Súper recomendados." },
  { name: "Luis R.", text: "Agendé por WhatsApp en dos minutos. Muy puntuales." },
  { name: "Carla P.", text: "El blanqueamiento quedó increíble y el precio fue el que me dijeron." },
];

export default function DentalLandingDemo() {
  return (
    <div className="min-h-screen bg-[#f7fbfb] font-sans text-slate-800 [color-scheme:light]">
      {/* Aviso de demo */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs text-slate-300">
        Demo de landing page creada por GiPiX · Negocio y datos ficticios ·{" "}
        <Link href="/#casos" className="inline-flex items-center gap-1 font-medium text-white underline underline-offset-2">
          <ArrowLeft className="size-3" aria-hidden="true" />
          Volver
        </Link>
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <p className="flex items-center gap-2 text-lg font-semibold text-teal-800">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-teal-600 text-white">
            <Smile className="size-5" aria-hidden="true" />
          </span>
          Clínica Dental Aurora
        </p>
        <a
          href="#agenda"
          className="hidden rounded-full bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700 sm:inline-flex"
        >
          Agenda tu cita
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-800">
              <Star className="size-3.5 fill-current" aria-hidden="true" />
              4.9 en Google · +1,200 pacientes
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Tu sonrisa en buenas manos, en Miraflores
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">
              Evaluación gratuita esta semana. Atención sin dolor, precios claros y citas el mismo día.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#agenda"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-teal-600 px-5 py-3.5 font-medium text-white transition-colors hover:bg-teal-700"
              >
                <CalendarCheck className="size-5" aria-hidden="true" />
                Reservar evaluación gratis
              </a>
              <a
                href="#agenda"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#25D366] px-5 py-3.5 font-medium text-white transition-colors hover:bg-[#1EBE5B]"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Escríbenos por WhatsApp
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {["Pago con Yape y tarjeta", "Lunes a sábado", "Estacionamiento"].map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <Check className="size-4 text-teal-600" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Imagen ilustrativa */}
          <div aria-hidden="true" className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500 to-cyan-700 p-8">
              <div className="flex h-full flex-col justify-end rounded-2xl border border-white/25 bg-white/10 p-6 text-white backdrop-blur-sm">
                <Smile className="mb-auto size-16 opacity-90" strokeWidth={1.4} />
                <p className="text-2xl font-semibold">Evaluación gratuita</p>
                <p className="mt-1 text-white/80">Diagnóstico + plan de tratamiento</p>
              </div>
            </div>
            <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-teal-900/10">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                <Clock className="size-5" />
              </span>
              <div className="text-sm">
                <p className="font-semibold text-slate-900">Citas hoy</p>
                <p className="text-slate-500">3 horarios disponibles</p>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Tratamientos más pedidos</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map(({ icon: I, title, text, price }) => (
                <article key={title} className="rounded-2xl border border-slate-200 p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <I className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="mt-1 text-slate-600">{text}</p>
                  <p className="mt-4 font-semibold text-teal-700">{price}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Lo que dicen nuestros pacientes</h2>
            <p className="mt-2 text-sm text-slate-500">Testimonios de ejemplo para esta demo.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <div className="flex gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-slate-700">“{r.text}”</blockquote>
                  <figcaption className="mt-4 text-sm font-medium text-slate-900">{r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Formulario */}
        <section id="agenda" className="bg-teal-700 py-16 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Reserva tu evaluación gratuita</h2>
              <p className="mt-3 text-teal-100">Te confirmamos la cita por WhatsApp en menos de una hora.</p>
              <p className="mt-6 flex items-center gap-2 text-sm text-teal-100">
                <MapPin className="size-4" aria-hidden="true" />
                Av. Ejemplo 123, Miraflores, Lima
              </p>
            </div>
            {/* Formulario de muestra: no envía datos */}
            <form className="space-y-4 rounded-2xl bg-white p-6 text-slate-800 shadow-xl">
              <div>
                <label htmlFor="d-nombre" className="text-sm font-medium">Nombre</label>
                <input id="d-nombre" type="text" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-teal-600 focus:outline-none" />
              </div>
              <div>
                <label htmlFor="d-cel" className="text-sm font-medium">Celular</label>
                <input id="d-cel" type="tel" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-teal-600 focus:outline-none" />
              </div>
              <div>
                <label htmlFor="d-trat" className="text-sm font-medium">Tratamiento</label>
                <select id="d-trat" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-teal-600 focus:outline-none">
                  <option>Evaluación gratuita</option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <button type="button" className="w-full rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700">
                Reservar cita
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm text-slate-500">
        © Clínica Dental Aurora (ficticia) · Demo creada por GiPiX
      </footer>
    </div>
  );
}
