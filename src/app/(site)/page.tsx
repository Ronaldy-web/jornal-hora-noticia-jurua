import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { HeroFeature } from "@/components/news/HeroFeature";
import { NewsGrid } from "@/components/news/NewsGrid";
import { NewsCard } from "@/components/news/NewsCard";
import { getFeaturedNews, getLatestNews, getNewsByCategory } from "@/lib/news";
import { categories } from "@/data/categories";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const revalidate = 60;

export default async function HomePage() {
  const [featured, latest, politica, esporte] = await Promise.all([
    getFeaturedNews(),
    getLatestNews(6),
    getNewsByCategory("politica", 3),
    getNewsByCategory("esporte", 3),
  ]);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-8">
        {featured ? (
          <Suspense fallback={<Skeleton className="w-full h-[480px] rounded-2xl" />}>
            <HeroFeature news={featured} />
          </Suspense>
        ) : null}
      </section>

      {/* Latest news */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" />
            <h2 className="text-xl font-black text-foreground uppercase tracking-wide">
              Últimas Notícias
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {latest.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </section>

      <Separator className="max-w-7xl mx-auto" />

      {/* Categories highlight */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Política */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="w-1 h-5 bg-red-600 rounded-full" />
                <h3 className="text-base font-black uppercase tracking-wide text-foreground">
                  Política
                </h3>
              </div>
              <Link
                href="/categoria/politica"
                className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
              >
                Ver mais <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              {politica.map((n) => (
                <NewsCard key={n.id} news={n} variant="horizontal" />
              ))}
            </div>
          </div>

          {/* Esporte */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="w-1 h-5 bg-green-600 rounded-full" />
                <h3 className="text-base font-black uppercase tracking-wide text-foreground">
                  Esporte
                </h3>
              </div>
              <Link
                href="/categoria/esporte"
                className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
              >
                Ver mais <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              {esporte.map((n) => (
                <NewsCard key={n.id} news={n} variant="horizontal" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category pills */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="bg-muted rounded-2xl p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 text-center">
            Explorar por categoria
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categoria/${cat.id}`}
                className={`px-4 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-80 ${cat.bgColor}`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
