import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAdminNews } from "@/lib/actions";
import { NewsForm } from "@/components/admin/NewsForm";

export const metadata: Metadata = { title: "Editar Notícia" };
export const revalidate = 0;

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const allNews = await getAdminNews();
  const news = allNews.find((n) => n.id === id);

  if (!news) notFound();

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Link
        href="/admin/noticias"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Voltar para notícias
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-black text-foreground">Editar Notícia</h1>
        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
          {news.title}
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
        <NewsForm news={news} />
      </div>
    </div>
  );
}
