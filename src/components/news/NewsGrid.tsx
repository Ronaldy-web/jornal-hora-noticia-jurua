"use client";

import { motion } from "framer-motion";
import { NewsCard } from "./NewsCard";
import type { News } from "@/types/news";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

interface NewsGridProps {
  news: News[];
  title?: string;
  columns?: 2 | 3 | 4;
}

export function NewsGrid({ news, title, columns = 3 }: NewsGridProps) {
  const gridClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <section>
      {title && (
        <div className="flex items-center gap-3 mb-6">
          <span className="w-1 h-6 bg-primary rounded-full" />
          <h2 className="text-xl font-black text-foreground uppercase tracking-wide">
            {title}
          </h2>
        </div>
      )}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className={`grid ${gridClass} gap-5`}
      >
        {news.map((n) => (
          <motion.div key={n.id} variants={item}>
            <NewsCard news={n} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
