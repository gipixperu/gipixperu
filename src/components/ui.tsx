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
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-soft">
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
        className="font-[family-name:var(--font-logo)] text-xl font-semibold tracking-tight text-accent-soft"
      >
        GiPiX
      </span>
      <span aria-hidden="true" className="mt-1 h-0.5 w-3/5 bg-accent-soft" />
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
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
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
