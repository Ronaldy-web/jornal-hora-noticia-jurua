import type { CategoryMeta } from "@/types/news";

export const categories: CategoryMeta[] = [
  {
    id: "politica",
    label: "Política",
    color: "oklch(0.55 0.2 27)",
    textColor: "text-red-600",
    bgColor: "bg-red-600",
  },
  {
    id: "cidade",
    label: "Cidade",
    color: "oklch(0.55 0.18 250)",
    textColor: "text-blue-600",
    bgColor: "bg-blue-600",
  },
  {
    id: "policia",
    label: "Polícia",
    color: "oklch(0.35 0.02 250)",
    textColor: "text-slate-700",
    bgColor: "bg-slate-700",
  },
  {
    id: "esporte",
    label: "Esporte",
    color: "oklch(0.55 0.16 145)",
    textColor: "text-green-600",
    bgColor: "bg-green-600",
  },
  {
    id: "regiao",
    label: "Região",
    color: "oklch(0.6 0.18 65)",
    textColor: "text-orange-500",
    bgColor: "bg-orange-500",
  },
  {
    id: "brasil",
    label: "Brasil",
    color: "oklch(0.5 0.18 270)",
    textColor: "text-indigo-600",
    bgColor: "bg-indigo-600",
  },
];

export function getCategoryMeta(id: string): CategoryMeta {
  return (
    categories.find((c) => c.id === id) ?? {
      id: "politica",
      label: id,
      color: "oklch(0.55 0 0)",
      textColor: "text-gray-600",
      bgColor: "bg-gray-600",
    }
  );
}
