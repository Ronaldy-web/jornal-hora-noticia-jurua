import type { Metadata } from "next";
import Link from "next/link";
import { PlusCircle, Pencil, Eye, Star } from "lucide-react";
import { getAdminNews } from "@/lib/actions";
import { getCategoryMeta } from "@/data/categories";
import { buttonVariants } from "@/components/ui/button";
import { DeleteNewsButton } from "@/components/admin/DeleteNewsButton";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Notícias" };
export const revalidate = 0;

export default async function AdminNewsPage() {
  const news = await getAdminNews();

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-foreground">Notícias</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {news.length} {news.length === 1 ? "notícia" : "notícias"} cadastradas
          </p>
        </div>
        <Link href="/admin/noticias/nova" className={cn(buttonVariants())}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Nova Notícia
        </Link>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Título</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">Categoria</th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Autor</th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground hidden lg:table-cell">Views</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {news.map((n) => {
              const cat = getCategoryMeta(n.category);
              return (
                <tr key={n.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      {n.featured && (
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                      )}
                      <span className="font-medium text-foreground line-clamp-1">
                        {n.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span
                      className={cn(
                        "text-[11px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded",
                        cat.bgColor
                      )}
                    >
                      {cat.label}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell text-muted-foreground">
                    {n.author}
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-right text-muted-foreground">
                    <span className="flex items-center justify-end gap-1">
                      <Eye className="w-3 h-3" />
                      {n.views.toLocaleString("pt-BR")}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/noticia/${n.slug}`}
                        target="_blank"
                        className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/admin/noticias/${n.id}/editar`}
                        className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <DeleteNewsButton id={n.id} title={n.title} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {news.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <svg className="w-8 h-8 mx-auto mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
            </svg>
            <p className="font-medium">Nenhuma notícia cadastrada</p>
            <p className="text-sm mt-1">Clique em "Nova Notícia" para começar</p>
          </div>
        )}
      </div>
    </div>
  );
}
