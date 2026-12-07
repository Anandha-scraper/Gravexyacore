import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/projectsData";
import { Arrow } from "@/components/ui/Elements";
import s from "@/styles/Site.module.css";
export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={s.projectCard}>
      <div className={s.projectImage}>
        <div>
          <Image
            src={project.heroImage}
            alt={`${project.client} project interface`}
            fill
            sizes="(max-width: 480px) 90vw, (max-width: 760px) 45vw, 580px"
          />
        </div>
      </div>
      <div className={s.projectInfo}>
        <div>
          <h3>{project.client}</h3>
          <p>{project.category}</p>
        </div>
        <Arrow diagonal />
      </div>
    </Link>
  );
}
export function Blueprint() {
  return (
    <div
      className={s.blueprint}
      role="img"
      aria-label="An idea becomes a working interface through design and engineering"
    >
      <div>
        <p className={s.blueprintLabel}>01 / Shape the idea</p>
        <div className={s.blueprintPaper}>
          <div className={s.blueprintLine} />
          <div className={s.blueprintLine} />
          <div className={s.blueprintAccent} />
        </div>
      </div>
      <span className={s.blueprintArrow}>→</span>
      <div>
        <p className={s.blueprintLabel}>02 / Make it work</p>
        <div className={s.blueprintPaper}>
          <div className={s.blueprintScreen}>
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
