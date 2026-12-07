import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projectsData";
import { Intro, Arrow, ConnectCTA } from "@/components/ui/Elements";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projectsData.find((v) => v.slug === slug);
  return p
    ? pageMetadata(p.client, p.summary, `/portfolio/${slug}`)
    : { title: "Project not found" };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projectsData.findIndex((v) => v.slug === slug);
  if (index < 0) notFound();
  const p = projectsData[index],
    next = projectsData[(index + 1) % projectsData.length];
  return (
    <>
      <Intro
        label={`Selected work / ${p.category}`}
        title={p.title}
        description={p.summary}
      />
      <div className={s.container}>
        <div className={s.caseHero}>
          <Image
            src={p.heroImage}
            alt={`${p.client} interface overview`}
            width={1600}
            height={1000}
            sizes="(max-width:760px) 90vw, 1200px"
            preload
          />
        </div>
        <div className={s.caseSub}>
          <span>{p.client}</span>
          <span>{p.category}</span>
          <Link href="/portfolio">← All projects</Link>
        </div>
        <div className={s.caseContent}>
          <aside className={s.caseAside}>
            <h2>The project</h2>
            <p>{p.client}</p>
            <div className={s.tagRow}>
              {p.techStack.map((v) => (
                <span className={s.tag} key={v}>
                  {v}
                </span>
              ))}
            </div>
          </aside>
          <div className={s.caseBody}>
            <section>
              <h2>The challenge</h2>
              <p>{p.challenge}</p>
            </section>
            <section>
              <h2>The approach</h2>
              <p>{p.solution}</p>
            </section>
            <section>
              <h2>What we delivered</h2>
              <ul className={s.list}>
                {p.keyDeliverables.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        {p.secondaryImage && (
          <div className={s.caseSecondary}>
            <Image
              src={p.secondaryImage}
              alt={`${p.client} additional interface view`}
              width={1500}
              height={950}
              sizes="(max-width:760px) 90vw, 1200px"
            />
          </div>
        )}
        <Link href={`/portfolio/${next.slug}`} className={s.nextProject}>
          <div>
            <p>Up next</p>
            <h2>{next.client}</h2>
          </div>
          <Arrow diagonal />
        </Link>
      </div>
      <ConnectCTA />
    </>
  );
}
