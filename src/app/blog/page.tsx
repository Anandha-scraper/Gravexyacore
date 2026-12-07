import { blogsData } from "@/data/blogsData";
import JournalGrid from "@/components/sections/JournalGrid";
import { ArticleArt } from "@/components/sections/ArticleCard";
import { Intro, Eyebrow, Action, ConnectCTA } from "@/components/ui/Elements";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Journal",
  "Ideas on software, product design, automation, and the decisions behind a useful digital product.",
  "/blog",
);
export default function Blog() {
  const featured = blogsData[0];
  return (
    <>
      <Intro
        label="The journal"
        title="A little perspective."
        accent="A useful next step."
        description="Notes on software, product decisions, and the systems that make everyday work easier."
      />
      <div className={s.container}>
        <section className={s.featuredArticle}>
          <ArticleArt index={0} />
          <div>
            <Eyebrow>Featured perspective</Eyebrow>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <Action href={`/blog/${featured.slug}`} secondary>
              Read the article
            </Action>
          </div>
        </section>
        <section aria-label="Journal articles">
          <JournalGrid
            articles={blogsData.map(
              ({ slug, title, category, readTime, summary }) => ({
                slug,
                title,
                category,
                readTime,
                summary,
              }),
            )}
          />
        </section>
      </div>
      <ConnectCTA />
    </>
  );
}
