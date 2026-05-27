"use server";

import { revalidatePath } from "next/cache";
import type { News } from "@/types/news";

const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function createNews(
  data: Omit<News, "id" | "views">
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured) {
    return { success: false, error: "Supabase não configurado. Configure as variáveis de ambiente." };
  }
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("news").insert({
      ...data,
      views: 0,
    });
    if (error) throw error;
    revalidatePath("/");
    revalidatePath("/admin/noticias");
    return { success: true };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export async function updateNews(
  id: string,
  data: Partial<Omit<News, "id">>
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured) {
    return { success: false, error: "Supabase não configurado." };
  }
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("news").update(data).eq("id", id);
    if (error) throw error;
    revalidatePath("/");
    revalidatePath("/admin/noticias");
    return { success: true };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export async function deleteNews(
  id: string
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured) {
    return { success: false, error: "Supabase não configurado." };
  }
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("news").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/");
    revalidatePath("/admin/noticias");
    return { success: true };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export async function getAdminNews(): Promise<News[]> {
  if (!isSupabaseConfigured) {
    const { mockNews } = await import("@/data/mockNews");
    return mockNews;
  }
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("published_at", { ascending: false });
    if (error) throw error;
    return (data as News[]) ?? [];
  } catch {
    const { mockNews } = await import("@/data/mockNews");
    return mockNews;
  }
}
