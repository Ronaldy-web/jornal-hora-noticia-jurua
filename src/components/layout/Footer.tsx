import Link from "next/link";
import { Radio, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background mt-auto">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary rounded-md flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <div className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  Jornal
                </div>
                <div className="text-[15px] font-black text-white leading-tight">
                  Hora da Notícia
                </div>
                <div className="text-[10px] text-white/50 font-medium">Rodrigues Alves — AC</div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              O portal de notícias do Vale do Juruá. Informação rápida, precisa
              e comprometida com a verdade para toda a região.
            </p>
            <div className="flex flex-col gap-2 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Rodrigues Alves, Acre — Brasil
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                (97) 99999-0000
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Categorias
            </h3>
            <ul className="flex flex-col gap-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categoria/${cat.id}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Links
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { href: "/", label: "Página Inicial" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/contato", label: "Contato" },
                { href: "/admin", label: "Painel Admin" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>
            © {year} Jornal Hora da Notícia Juruá. Todos os direitos reservados.
          </span>
          <span>Desenvolvido com dedicação para o Vale do Juruá</span>
        </div>
      </div>
    </footer>
  );
}
