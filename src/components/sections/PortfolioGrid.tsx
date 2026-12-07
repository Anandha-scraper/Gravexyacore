"use client";
import { useState } from "react";
import { projectsData } from "@/data/projectsData";
import { ProjectCard } from "@/components/sections/Work";
import s from "@/styles/Site.module.css";
import f from "@/styles/Filters.module.css";
export default function PortfolioGrid() {
  const [category, setCategory] = useState("All projects");
  const categories = [
    "All projects",
    ...new Set(projectsData.map((v) => v.category)),
  ];
  const items = projectsData.filter(
    (v) => category === "All projects" || v.category === category,
  );
  return (
    <>
      <div className={f.filters} aria-label="Filter projects">
        {categories.map((v) => (
          <button
            key={v}
            className={category === v ? f.active : ""}
            aria-pressed={category === v}
            onClick={() => setCategory(v)}
          >
            {v}
          </button>
        ))}
      </div>
      <p className={f.count} aria-live="polite">
        {items.length} project{items.length !== 1 ? "s" : ""}
      </p>
      <div className={s.projectGrid}>
        {items.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
