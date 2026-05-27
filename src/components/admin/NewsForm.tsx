"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";
import type { News } from "@/types/news";
import { cn } from "@/lib/utils";
import { createNews, updateNews } from "@/lib/actions";

const schema = z.object({
  title: z.string().min(5, "Título muito curto"),
  slug: z.string().min(3, "Slug inválido").regex(/^[a-z0-9-]+$/, "Slug: apenas letras minúsculas, números e hífens"),
  excerpt: z.string().min(20, "Resumo muito curto"),
  content: z.string().min(50, "Conteúdo muito curto"),
  category: z.enum(["politica", "cidade", "policia", "esporte", "regiao", "brasil"]),
  image_url: z.string().url("URL de imagem inválida"),
  author: z.string().min(2, "Nome do autor inválido"),
  published_at: z.string().min(1, "Data obrigatória"),
  featured: z.boolean(),
});

type FormData = z.infer<typeof schema>;

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

interface NewsFormProps {
  news?: News;
}

export function NewsForm({ news }: NewsFormProps) {
  const router = useRouter();
  const isEdit = !!news;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: news
      ? {
          title: news.title,
          slug: news.slug,
          excerpt: news.excerpt,
          content: news.content,
          category: news.category,
          image_url: news.image_url,
          author: news.author,
          published_at: news.published_at.slice(0, 16),
          featured: news.featured,
        }
      : {
          title: "",
          slug: "",
          excerpt: "",
          content: "",
          category: "cidade",
          image_url: "",
          author: "",
          published_at: new Date().toISOString().slice(0, 16),
          featured: false,
        },
  });

  const titleValue = watch("title");

  function handleTitleBlur() {
    if (!isEdit) {
      setValue("slug", slugify(titleValue), { shouldValidate: true });
    }
  }

  async function onSubmit(data: FormData) {
    const result = isEdit
      ? await updateNews(news.id, { ...data, published_at: new Date(data.published_at).toISOString() })
      : await createNews({ ...data, published_at: new Date(data.published_at).toISOString() });

    if (result.success) {
      toast.success(isEdit ? "Notícia atualizada!" : "Notícia criada!");
      router.push("/admin/noticias");
      router.refresh();
    } else {
      toast.error(result.error ?? "Erro ao salvar.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      {/* Title */}
      <div className="space-y-1.5">
        <Label htmlFor="title">Título *</Label>
        <Input
          id="title"
          {...register("title")}
          onBlur={handleTitleBlur}
          placeholder="Título da notícia"
        />
        {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
      </div>

      {/* Slug */}
      <div className="space-y-1.5">
        <Label htmlFor="slug">Slug *</Label>
        <Input
          id="slug"
          {...register("slug")}
          placeholder="url-da-noticia"
          className="font-mono text-sm"
        />
        {errors.slug && <p className="text-xs text-destructive">{errors.slug.message}</p>}
      </div>

      {/* Category + Author row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Categoria *</Label>
          <Select
            defaultValue={news?.category ?? "cidade"}
            onValueChange={(val) => setValue("category", val as FormData["category"], { shouldValidate: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecionar categoria" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="author">Autor *</Label>
          <Input id="author" {...register("author")} placeholder="Nome do repórter" />
          {errors.author && <p className="text-xs text-destructive">{errors.author.message}</p>}
        </div>
      </div>

      {/* Published at + Featured row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="published_at">Data de publicação *</Label>
          <Input id="published_at" type="datetime-local" {...register("published_at")} />
          {errors.published_at && <p className="text-xs text-destructive">{errors.published_at.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Destaque</Label>
          <div className="flex items-center gap-3 h-10">
            <input
              id="featured"
              type="checkbox"
              {...register("featured")}
              className="w-4 h-4 rounded accent-primary cursor-pointer"
            />
            <Label htmlFor="featured" className="cursor-pointer font-normal text-muted-foreground">
              Exibir como notícia em destaque
            </Label>
          </div>
        </div>
      </div>

      {/* Image URL */}
      <div className="space-y-1.5">
        <Label htmlFor="image_url">URL da imagem *</Label>
        <Input id="image_url" {...register("image_url")} placeholder="https://..." />
        {errors.image_url && <p className="text-xs text-destructive">{errors.image_url.message}</p>}
      </div>

      {/* Excerpt */}
      <div className="space-y-1.5">
        <Label htmlFor="excerpt">Resumo *</Label>
        <Textarea
          id="excerpt"
          {...register("excerpt")}
          rows={3}
          placeholder="Breve descrição que aparece nos cards de notícia..."
        />
        {errors.excerpt && <p className="text-xs text-destructive">{errors.excerpt.message}</p>}
      </div>

      {/* Content */}
      <div className="space-y-1.5">
        <Label htmlFor="content">
          Conteúdo * <span className="text-muted-foreground font-normal text-xs">(HTML aceito)</span>
        </Label>
        <Textarea
          id="content"
          {...register("content")}
          rows={12}
          placeholder="<p>Corpo da notícia...</p>"
          className="font-mono text-sm"
        />
        {errors.content && <p className="text-xs text-destructive">{errors.content.message}</p>}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {isEdit ? "Salvar alterações" : "Publicar notícia"}
        </Button>
        <button
          type="button"
          onClick={() => router.push("/admin/noticias")}
          disabled={isSubmitting}
          className={cn(buttonVariants({ variant: "outline" }), "disabled:opacity-50")}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
