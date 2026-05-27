import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCategoryMeta } from "@/data/categories";
import type { News } from "@/types/news";

interface NewsCardProps {
  news: News;
  variant?: "default" | "horizontal" | "compact";
  className?: string;
}

export function NewsCard({ news, variant = "default", className }: NewsCardProps) {
  const cat = getCategoryMeta(news.category);
  const timeAgo = formatDistanceToNow(new Date(news.published_at), {
    addSuffix: true,
    locale: ptBR,
  });

  if (variant === "horizontal") {
    return (
      <Link href={`/noticia/${news.slug}`} className={cn("group flex gap-3 items-start", className)}>
        <div className="relative w-24 h-16 rounded-md overflow-hidden shrink-0 bg-muted">
          <Image
            src={news.image_url}
            alt={news.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="96px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className={cn("text-[10px] font-bold uppercase tracking-wider", cat.textColor)}>
            {cat.label}
          </span>
          <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mt-0.5">
            {news.title}
          </h3>
          <p className="text-[11px] text-muted-foreground mt-1">{timeAgo}</p>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/noticia/${news.slug}`} className={cn("group block py-3 border-b border-border last:border-0", className)}>
        <span className={cn("text-[10px] font-bold uppercase tracking-wider", cat.textColor)}>
          {cat.label}
        </span>
        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mt-0.5">
          {news.title}
        </h3>
        <p className="text-[11px] text-muted-foreground mt-1">{timeAgo}</p>
      </Link>
    );
  }

  return (
    <Link
      href={`/noticia/${news.slug}`}
      className={cn(
        "group flex flex-col bg-card rounded-xl overflow-hidden border border-border hover:border-primary/20 hover:shadow-md transition-all duration-200",
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={news.image_url}
          alt={news.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <span
          className={cn(
            "absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded",
            cat.bgColor
          )}
        >
          {cat.label}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors line-clamp-3 leading-snug text-[0.9375rem]">
          {news.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 leading-relaxed flex-1">
          {news.excerpt}
        </p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <span className="text-xs text-muted-foreground">{news.author}</span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Eye className="w-3 h-3" />
            <span>{news.views.toLocaleString("pt-BR")}</span>
            <span>·</span>
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
