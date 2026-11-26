import { ArrowRight, Check, Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import { contact, nav, site, social, whatsappUrl } from "@/content/site";
import { Container, Logo } from "./ui";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-bg/80 px-3.5 py-2.5 text-sm text-fg transition-[border-color,box-shadow] duration-150 placeholder:text-muted/60 hover:border-muted/40 focus:border-accent-soft focus:shadow-[0_0_0_3px_rgb(232_134_77/0.15)] focus:outline-none";
const labelCls = "text-sm font-medium text-fg";

export function ContactCta() {
  const f = contact.form;
  return (
    <section id="contacto" className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-surface px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          {/* Brillo naranja de fondo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_0%_0%,rgb(200_88_28/0.18),transparent_70%),radial-gradient(ellipse_50%_50%_at_100%_100%,rgb(200_88_28/0.08),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-soft/50 to-transparent"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {contact.title}
              </h2>
              <p className="mt-4 max-w-md text-muted">{contact.subtitle}</p>
              <ul className="mt-8 space-y-3 text-sm">
                {contact.checks.map((c) => (
                  <li key={c} className="flex items-center gap-3">
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Check className="size-3 text-accent-soft" aria-hidden="true" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-line pt-6">
                <p className="text-sm text-muted">{contact.chatPrompt}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent-soft"
                >
                  <MessageCircle className="size-4 text-accent-soft" aria-hidden="true" />
                  {contact.cta}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Maqueta: sin envío real por ahora */}
            <form className="rounded-2xl border border-line bg-bg/60 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm max-sm:-mx-1 sm:p-8">
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nombre" className={labelCls}>
                      {f.name}
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      placeholder={f.namePh}
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="empresa" className={labelCls}>
                      {f.company}
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      autoComplete="organization"
                      placeholder={f.companyPh}
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="telefono" className={labelCls}>
                    {f.phone}
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    autoComplete="tel"
                    placeholder={f.phonePh}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="mensaje" className={labelCls}>
                    {f.message}
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={3}
                    placeholder={f.messagePh}
                    className={`${field} resize-none`}
                  />
                </div>
                <button
                  type="button"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
                >
                  {f.submit}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <p className="text-center text-xs text-muted">{f.note}</p>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

const footerLink = "text-muted transition-colors hover:text-accent-soft";

// Iconos de marca con el mismo trazo que lucide (lucide-react ya no incluye marcas).
const socialPaths: Record<(typeof social)[number]["icon"], React.ReactNode> = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  tiktok: (
    <path d="M21 7.9v4a9.9 9.9 0 0 1-5-1.9v4.5a6.5 6.5 0 1 1-8-6.3v4.3a2.5 2.5 0 1 0 4 2V3h4.1A6 6 0 0 0 21 7.9z" />
  ),
};

function SocialLinks() {
  return (
    <ul className="mt-6 flex gap-3">
      {social.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            aria-label={s.name}
            {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent-soft hover:text-accent-soft"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              {socialPaths[s.icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const contactItems = [
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MessageCircle, label: "WhatsApp", href: whatsappUrl, external: true },
    { icon: Globe, label: site.web, href: `https://${site.web}`, external: true },
    { icon: MapPin, label: site.location },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="text-2xl" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
          <SocialLinks />
        </div>

        <nav aria-label="Pie de página">
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-fg">Navegación</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={footerLink}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-fg">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {contactItems.map(({ icon: I, label, href, external }) => (
              <li key={label} className="flex items-center gap-3">
                <I className="size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                {href ? (
                  <a
                    href={href}
                    className={`${footerLink} break-all`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-muted">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="py-5 pr-20 text-xs text-muted">
          © {site.year} {site.name}. Todos los derechos reservados.
        </Container>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fab fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_0_0_rgb(37_211_102/0),0_8px_20px_rgb(0_0_0/0.35)] transition-[background-color,scale,box-shadow] duration-200 ease-out hover:scale-110 hover:bg-[#1EBE5B] hover:shadow-[0_0_0_8px_rgb(37_211_102/0.25),0_10px_28px_rgb(0_0_0/0.4)] active:scale-95 active:duration-100"
    >
      {/* Logo de WhatsApp: bocadillo con cola y auricular */}
      <svg viewBox="0 0 24 24" className="relative size-8" aria-hidden="true">
        <path
          d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          transform="translate(6.9 6.9) scale(0.425)"
          fill="currentColor"
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        />
      </svg>
    </a>
  );
}
