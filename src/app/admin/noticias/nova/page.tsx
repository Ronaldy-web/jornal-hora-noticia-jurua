import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NewsForm } from "@/components/admin/NewsForm";

export const metadata: Metadata = { title: "Nova Notícia" };

export default function NewNewsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Link
        href="/admin/noticias"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Voltar para notícias
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-black text-foreground">Nova Notícia</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Preencha os campos e clique em publicar.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
        <NewsForm />
      </div>
    </div>
  );
}
