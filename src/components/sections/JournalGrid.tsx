"use client";
import { useState } from "react";
import type { BlogItem } from "@/data/blogsData";
import ArticleCard from "./ArticleCard";
import s from "@/styles/Site.module.css";
import f from "@/styles/Filters.module.css";
export default function JournalGrid({
  articles,
}: {
  articles: Pick<
    BlogItem,
    "slug" | "title" | "category" | "readTime" | "summary"
  >[];
}) {
  const [topic, setTopic] = useState("All topics"),
    [query, setQuery] = useState("");
  const items = articles.filter(
    (v) =>
      (topic === "All topics" || v.category === topic) &&
      `${v.title} ${v.summary}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className={f.search}>
        <label htmlFor="journal-search">Find an idea</label>
        <input
          id="journal-search"
          type="search"
          placeholder="Search articles…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className={f.filters} aria-label="Filter articles">
        {["All topics", ...new Set(articles.map((v) => v.category))].map(
          (v) => (
            <button
              key={v}
              className={topic === v ? f.active : ""}
              aria-pressed={topic === v}
              onClick={() => setTopic(v)}
            >
              {v}
            </button>
          ),
        )}
      </div>
      <p className={f.count} aria-live="polite">
        {items.length} article{items.length !== 1 ? "s" : ""}
      </p>
      {items.length ? (
        <div className={s.articleGrid}>
          {items.map((article, i) => (
            <ArticleCard article={article} index={i} key={article.slug} />
          ))}
        </div>
      ) : (
        <div className={f.empty}>
          <p>No articles match this search. Try a different phrase or topic.</p>
          <button
            onClick={() => {
              setTopic("All topics");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}
