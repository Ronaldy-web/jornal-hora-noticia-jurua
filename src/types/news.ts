export type Category =
  | "politica"
  | "cidade"
  | "policia"
  | "esporte"
  | "regiao"
  | "brasil";

export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  image_url: string;
  author: string;
  published_at: string;
  featured: boolean;
  views: number;
}

export interface CategoryMeta {
  id: Category;
  label: string;
  color: string;
  textColor: string;
  bgColor: string;
}
