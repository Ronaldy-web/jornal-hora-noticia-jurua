"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Radio, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-foreground text-background px-4 py-1.5 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-[11px] opacity-70 hidden md:block">
            {new Intl.DateTimeFormat("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            }).format(new Date())}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Rádio ao vivo — em breve</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 bg-primary rounded-md flex items-center justify-center">
              <Radio className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-primary uppercase tracking-widest leading-none">
                Jornal
              </div>
              <div className="text-[15px] font-black text-foreground leading-tight">
                Hora da Notícia
              </div>
              <div className="text-[10px] text-muted-foreground font-medium leading-none">
                Rodrigues Alves — AC
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink href="/" active={pathname === "/"}>
              Início
            </NavLink>
            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                href={`/categoria/${cat.id}`}
                active={pathname === `/categoria/${cat.id}`}
              >
                {cat.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              aria-label="Buscar"
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Search className="w-4.5 h-4.5" />
            </button>
            <button
              aria-label="Menu"
              className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-0.5">
            <MobileNavLink href="/" onClick={() => setMenuOpen(false)}>
              Início
            </MobileNavLink>
            {categories.map((cat) => (
              <MobileNavLink
                key={cat.id}
                href={`/categoria/${cat.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {cat.label}
              </MobileNavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
        active
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      )}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-3 py-2.5 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
    >
      {children}
    </Link>
  );
}
