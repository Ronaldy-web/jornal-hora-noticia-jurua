"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Eye } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { getCategoryMeta } from "@/data/categories";
import type { News } from "@/types/news";

export function HeroFeature({ news }: { news: News }) {
  const cat = getCategoryMeta(news.category);
  const timeAgo = formatDistanceToNow(new Date(news.published_at), {
    addSuffix: true,
    locale: ptBR,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Link
        href={`/noticia/${news.slug}`}
        className="group relative flex rounded-2xl overflow-hidden bg-foreground min-h-[400px] md:min-h-[480px]"
      >
        {/* Background image */}
        <Image
          src={news.image_url}
          alt={news.title}
          fill
          priority
          className="object-cover opacity-60 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
          sizes="(max-width: 768px) 100vw, 1200px"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-end p-6 md:p-10 w-full">
          <span
            className={cn(
              "self-start text-[11px] font-black uppercase tracking-widest text-white px-2.5 py-1 rounded mb-4",
              cat.bgColor
            )}
          >
            {cat.label} · Destaque
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-3 max-w-3xl group-hover:text-white/90 transition-colors">
            {news.title}
          </h2>
          <p className="text-white/75 text-sm md:text-base leading-relaxed max-w-2xl mb-5 line-clamp-2">
            {news.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/60 text-xs">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {timeAgo}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {news.views.toLocaleString("pt-BR")} visualizações
              </span>
              <span>Por {news.author}</span>
            </div>
            <span className="hidden md:flex items-center gap-1.5 text-white text-sm font-semibold group-hover:gap-2.5 transition-all">
              Ler completo
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
