import Link from "next/link";
import { notFound } from "next/navigation";
import { blogsData } from "@/data/blogsData";
import ArticleCard from "@/components/sections/ArticleCard";
import { Intro, Eyebrow, FAQ, ConnectCTA } from "@/components/ui/Elements";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return blogsData.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = blogsData.find((v) => v.slug === slug);
  return article
    ? pageMetadata(article.title, article.summary, `/blog/${slug}`)
    : { title: "Article not found" };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const article = blogsData.find((v) => v.slug === slug);
  if (!article) notFound();
  const related = blogsData
    .filter((v) => article.relatedSlugs.includes(v.slug))
    .slice(0, 3);
  return (
    <>
      <Intro
        label={`Journal / ${article.category}`}
        title={article.title}
        description={article.summary}
      />
      <div className={s.container}>
        <div className={s.articleLayout}>
          <aside className={s.processIndex}>
            <Eyebrow>On this page</Eyebrow>
            {article.sections.map((v) => (
              <a key={v.id} href={`#${v.id}`}>
                {v.title}
              </a>
            ))}
            <Link href="/blog">← Back to journal</Link>
          </aside>
          <article className={s.articleBody}>
            <div className={s.articleMeta}>
              <span>{article.author}</span>
              <span>{article.date}</span>
              <span>{article.readTime}</span>
            </div>
            <section>
              <p>{article.intro}</p>
            </section>
            {article.sections.map((v) => (
              <section key={v.id} id={v.id}>
                <h2>{v.title}</h2>
                <p>{v.content}</p>
                {v.diagram && (
                  <div className={s.stagePanel}>
                    <h3>{v.diagram.title}</h3>
                    <ol>
                      {v.diagram.steps.map((step) => (
                        <li key={step.step}>
                          <strong>{step.step}</strong> — {step.text}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            ))}
            <section>
              <h2>What to take away</h2>
              <p>{article.conclusion}</p>
              <ul className={s.list}>
                {article.keyTakeaways.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </section>
            {article.faqs.length > 0 && (
              <section>
                <h2>Common questions</h2>
                <FAQ items={article.faqs} />
              </section>
            )}
          </article>
        </div>
        {related.length > 0 && (
          <section className={s.section}>
            <div className={s.sectionHead}>
              <h2>Keep exploring.</h2>
            </div>
            <div className={s.articleGrid}>
              {related.map((v, i) => (
                <ArticleCard article={v} index={i} key={v.slug} />
              ))}
            </div>
          </section>
        )}
      </div>
      <ConnectCTA />
    </>
  );
}
