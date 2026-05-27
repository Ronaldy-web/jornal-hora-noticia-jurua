import type { News, Category } from "@/types/news";
import { mockNews } from "@/data/mockNews";

const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function getSupabaseNews(): Promise<News[]> {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data as News[];
}

export async function getAllNews(): Promise<News[]> {
  if (!isSupabaseConfigured) return mockNews;
  try {
    return await getSupabaseNews();
  } catch {
    return mockNews;
  }
}

export async function getFeaturedNews(): Promise<News | null> {
  const all = await getAllNews();
  return all.find((n) => n.featured) ?? all[0] ?? null;
}

export async function getLatestNews(limit = 6): Promise<News[]> {
  const all = await getAllNews();
  return all.filter((n) => !n.featured).slice(0, limit);
}

export async function getNewsByCategory(
  category: Category,
  limit = 20
): Promise<News[]> {
  const all = await getAllNews();
  return all.filter((n) => n.category === category).slice(0, limit);
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  const all = await getAllNews();
  return all.find((n) => n.slug === slug) ?? null;
}

export async function getRelatedNews(
  current: News,
  limit = 3
): Promise<News[]> {
  const all = await getAllNews();
  return all
    .filter((n) => n.id !== current.id && n.category === current.category)
    .slice(0, limit);
}
