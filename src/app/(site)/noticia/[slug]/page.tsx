import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Clock, Eye, ArrowLeft, User } from "lucide-react";
import { getNewsBySlug, getRelatedNews, getAllNews } from "@/lib/news";
import { getCategoryMeta } from "@/data/categories";
import { NewsCard } from "@/components/news/NewsCard";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export const revalidate = 60;

export async function generateStaticParams() {
  const news = await getAllNews();
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);
  if (!news) return {};
  return {
    title: news.title,
    description: news.excerpt,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      images: [{ url: news.image_url }],
    },
  };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [news, related] = await Promise.all([
    getNewsBySlug(slug),
    getNewsBySlug(slug).then((n) => (n ? getRelatedNews(n, 3) : [])),
  ]);

  if (!news) notFound();

  const cat = getCategoryMeta(news.category);
  const publishDate = format(new Date(news.published_at), "d 'de' MMMM 'de' yyyy", {
    locale: ptBR,
  });

  return (
    <article className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 pt-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Voltar
        </Link>
      </div>

      {/* Article header */}
      <header className="max-w-4xl mx-auto px-4 mb-6">
        <span
          className={cn(
            "inline-block text-[11px] font-black uppercase tracking-widest text-white px-2.5 py-1 rounded mb-4",
            cat.bgColor
          )}
        >
          {cat.label}
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-foreground leading-tight mb-4">
          {news.title}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-5">
          {news.excerpt}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            {news.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {publishDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            {news.views.toLocaleString("pt-BR")} visualizações
          </span>
        </div>
      </header>

      {/* Hero image */}
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
          <Image
            src={news.image_url}
            alt={news.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>
      </div>

      {/* Article content */}
      <div className="max-w-3xl mx-auto px-4 mb-12">
        <div
          className="prose-news"
          dangerouslySetInnerHTML={{ __html: news.content }}
        />
      </div>

      <Separator className="max-w-5xl mx-auto mb-10" />

      {/* Related news */}
      {related.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 pb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1 h-6 bg-primary rounded-full" />
            <h2 className="text-lg font-black uppercase tracking-wide">
              Veja também
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((n) => (
              <NewsCard key={n.id} news={n} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
