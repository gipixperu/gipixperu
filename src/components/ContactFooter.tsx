import { Check, Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import { contact, developer, nav, site, social, whatsappUrl } from "@/content/site";
import { Container, Logo, WhatsAppIcon, linkedinPaths } from "./ui";
import { ContactForm } from "./ContactForm";
import { CurrentYear } from "./CurrentYear";

export function ContactCta() {
  // Sin margen superior: la sección de preguntas ya deja su propio espacio debajo.
  return (
    <section id="contacto" className="pb-16">
      <Container>
        <div className="reveal relative overflow-hidden rounded-3xl border border-accent/25 bg-surface px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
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
              <ul className="mt-6 space-y-4 text-lg font-medium">
                {contact.checks.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <Check className="size-4 text-accent-soft" aria-hidden="true" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>

              {/* Contacto directo, para quien prefiere no llenar el formulario */}
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-sm text-muted">{contact.directLabel}</p>
                <ul className="mt-3 space-y-2.5 text-base">
                  <li>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 font-medium transition-colors hover:text-accent-soft"
                    >
                      <MessageCircle className="size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                      {site.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-3 break-all font-medium transition-colors hover:text-accent-soft"
                    >
                      <Mail className="size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

const footerLink = "text-muted transition-colors hover:text-accent-soft";

// Iconos de marca con el mismo trazo que lucide (lucide-react ya no incluye marcas).
// Incluye redes que hoy no se muestran, para poder volver a activarlas solo desde site.ts.
const socialPaths: Record<"linkedin" | "instagram" | "facebook" | "tiktok", React.ReactNode> = {
  linkedin: linkedinPaths,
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
    { icon: MessageCircle, label: site.whatsappDisplay, href: whatsappUrl, external: true },
    { icon: Globe, label: site.web, href: `https://${site.web}`, external: true },
    { icon: MapPin, label: site.location },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 sm:py-12 lg:gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="text-xl" />
          <p className="mt-4 max-w-xs text-[17px] leading-relaxed text-muted">{site.tagline}</p>
          <SocialLinks />
        </div>

        <nav aria-label="Pie de página">
          <h3 className="text-base font-medium uppercase tracking-[0.18em] text-fg">Navegación</h3>
          <ul className="mt-4 space-y-4 text-[17px]">
            {/* El menú de arriba ya tiene el botón de contacto; aquí se agrega como enlace */}
            {[...nav, { label: "Contacto", href: "#contacto" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={footerLink}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-base font-medium uppercase tracking-[0.18em] text-fg">Contacto</h3>
          <ul className="mt-4 space-y-4 text-[17px]">
            {contactItems.map(({ icon: I, label, href, external }) => (
              <li key={label} className="flex items-center gap-3">
                <I className="size-5 shrink-0 text-accent-soft" aria-hidden="true" />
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
        {/* pr-20 deja libre la esquina del botón flotante de WhatsApp */}
        <Container className="flex flex-col gap-2 py-5 pr-20 text-[15px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. Todos los derechos reservados.
          </p>
          <p>
            Desarrollado por: <span className="font-medium text-fg/80">{developer.email}</span>
          </p>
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
      className="fab fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_rgb(0_0_0/0.35)]"
    >
      <WhatsAppIcon className="relative size-8" />
    </a>
  );
}
