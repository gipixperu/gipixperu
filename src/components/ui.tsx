import {
  BookOpen,
  Box,
  Building2,
  CalendarCheck,
  Check,
  Eye,
  EyeOff,
  Layers,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Plug,
  Puzzle,
  RefreshCw,
  Repeat,
  SearchX,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  layers: Layers,
  repeat: Repeat,
  puzzle: Puzzle,
  "eye-off": EyeOff,
  eye: Eye,
  "layout-dashboard": LayoutDashboard,
  smartphone: Smartphone,
  "message-circle": MessageCircle,
  box: Box,
  building: Building2,
  megaphone: Megaphone,
  refresh: RefreshCw,
  "shopping-cart": ShoppingCart,
  "shopping-bag": ShoppingBag,
  "book-open": BookOpen,
  plug: Plug,
  "search-x": SearchX,
  messages: MessagesSquare,
  "calendar-check": CalendarCheck,
  check: Check,
  x: X,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? Box;
  return <C className={className} aria-hidden="true" strokeWidth={1.6} />;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-accent-soft">
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${className}`}
    >
      {children}
    </h2>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="GiPiX"
      className={`inline-flex flex-col items-center leading-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="font-[family-name:var(--font-logo)] font-semibold tracking-tight text-accent-soft"
      >
        GiPiX
      </span>
      <span aria-hidden="true" className="mt-1 h-[max(2px,0.09em)] w-3/5 bg-accent-soft" />
    </span>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "outline";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  external,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-line text-fg hover:border-accent-soft hover:text-accent-soft";
  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function IconBox({ name }: { name: string }) {
  return (
    <span className="mb-5 inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface-2 text-accent-soft">
      <Icon name={name} className="size-5" />
    </span>
  );
}

// Retraso de la aparición al hacer scroll (.reveal), para escalonar elementos hermanos.
export const revealDelay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Logo de WhatsApp: bocadillo con cola y auricular. Toma el color del texto.
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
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
  );
}

// Trazos del logo de LinkedIn (mismo estilo que lucide, que ya no incluye marcas).
// Se comparten entre el footer y la sección Nosotros.
export const linkedinPaths = (
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </>
);

export function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {linkedinPaths}
    </svg>
  );
}
