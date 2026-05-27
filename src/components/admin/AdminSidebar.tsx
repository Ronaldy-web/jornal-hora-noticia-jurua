"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Radio, LayoutDashboard, Newspaper, PlusCircle, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/noticias", label: "Notícias", icon: Newspaper, exact: false },
  { href: "/admin/noticias/nova", label: "Nova Notícia", icon: PlusCircle, exact: true },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-foreground text-background flex flex-col shrink-0 min-h-screen">
      <div className="p-5 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] font-bold text-primary uppercase tracking-widest">
              Admin
            </div>
            <div className="text-sm font-black text-white leading-tight">
              Hora da Notícia
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-0.5">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Home className="w-4 h-4 shrink-0" />
          Ver site
        </Link>
      </div>
    </aside>
  );
}
