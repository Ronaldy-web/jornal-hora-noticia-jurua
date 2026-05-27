import type { Metadata } from "next";
import Link from "next/link";
import { PlusCircle, Newspaper, Eye, Star } from "lucide-react";
import { getAdminNews } from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };
export const revalidate = 60;

export default async function AdminDashboardPage() {
  const news = await getAdminNews();

  const total = news.length;
  const featured = news.filter((n) => n.featured).length;
  const totalViews = news.reduce((acc, n) => acc + n.views, 0);
  const recent = news.slice(0, 5);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Visão geral do portal
          </p>
        </div>
        <Link href="/admin/noticias/nova" className={cn(buttonVariants())}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Nova Notícia
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Newspaper className="w-4 h-4" />
              Total de Notícias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-foreground">{total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Star className="w-4 h-4" />
              Em Destaque
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-foreground">{featured}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Total de Visualizações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black text-foreground">
              {totalViews.toLocaleString("pt-BR")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-bold">Notícias Recentes</CardTitle>
          <Link href="/admin/noticias" className="text-sm text-primary font-medium hover:underline">
            Ver todas
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {recent.map((n) => (
              <li key={n.id} className="flex items-center justify-between px-6 py-4">
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-sm font-semibold text-foreground line-clamp-1">
                    {n.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {n.category} · {n.author}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {n.views.toLocaleString("pt-BR")}
                  </span>
                  <Link
                    href={`/admin/noticias/${n.id}/editar`}
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  >
                    Editar
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
