import Link from "next/link";
import type { BlogItem } from "@/data/blogsData";
import { Arrow } from "@/components/ui/Elements";
import s from "@/styles/Site.module.css";
export function ArticleArt({ index = 0 }: { index?: number }) {
  return (
    <div className={s.articleArt} aria-hidden="true">
      <span>{["{ }", "↗", "AI", "⌘"][index % 4]}</span>
      <Arrow diagonal />
    </div>
  );
}
export default function ArticleCard({
  article,
  index = 0,
}: {
  article: Pick<BlogItem, "slug" | "title" | "category" | "readTime">;
  index?: number;
}) {
  return (
    <Link className={s.articleCard} href={`/blog/${article.slug}`}>
      <ArticleArt index={index} />
      <p>
        {article.category} / {article.readTime}
      </p>
      <h3>{article.title}</h3>
      <span>Read the article ↗</span>
    </Link>
  );
}
