import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Category } from "@/types/news";
import { getNewsByCategory } from "@/lib/news";
import { categories, getCategoryMeta } from "@/data/categories";
import { NewsGrid } from "@/components/news/NewsGrid";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export async function generateStaticParams() {
  return categories.map((c) => ({ categoria: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const cat = getCategoryMeta(categoria);
  return {
    title: cat.label,
    description: `Todas as notícias de ${cat.label} do Vale do Juruá.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const validCategories = categories.map((c) => c.id);
  if (!validCategories.includes(categoria as Category)) notFound();

  const [cat, news] = await Promise.all([
    Promise.resolve(getCategoryMeta(categoria)),
    getNewsByCategory(categoria as Category, 20),
  ]);

  return (
    <div className="min-h-screen bg-background">
      {/* Category header */}
      <div className={cn("text-white py-10", cat.bgColor)}>
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-[11px] font-bold uppercase tracking-widest opacity-70 mb-1">
            Categoria
          </p>
          <h1 className="text-4xl font-black">{cat.label}</h1>
          <p className="text-white/70 text-sm mt-1">
            {news.length} {news.length === 1 ? "notícia" : "notícias"} encontradas
          </p>
        </div>
      </div>

      {/* News */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {news.length > 0 ? (
          <NewsGrid news={news} />
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              Nenhuma notícia nesta categoria ainda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
