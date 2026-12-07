import { notFound } from "next/navigation";
import { servicesData } from "@/data/servicesData";
import { projectsData } from "@/data/projectsData";
import {
  Intro,
  Action,
  Eyebrow,
  FAQ,
  ConnectCTA,
} from "@/components/ui/Elements";
import { Blueprint, ProjectCard } from "@/components/sections/Work";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return servicesData.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = servicesData.find((v) => v.slug === slug);
  return item
    ? pageMetadata(item.title, item.shortDesc, `/services/${slug}`)
    : { title: "Service not found" };
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const item = servicesData.find((v) => v.slug === slug);
  if (!item) notFound();
  const project = projectsData[item.category === "enterprise" ? 3 : 0];
  return (
    <>
      <Intro
        label={`Services / ${item.title}`}
        title={item.title}
        description={item.subtitle}
      />
      <section className={`${s.container} ${s.split}`}>
        <div>
          <Eyebrow>Made for your next step</Eyebrow>
          <h2>
            Start with the
            <br />
            work that matters.
          </h2>
          <div className={s.actions}>
            <Action href={`/lets-connect?service=${slug}`}>
              Discuss a project
            </Action>
          </div>
        </div>
        <div>
          <p className={s.bodyCopy}>{item.fullDesc}</p>
          <ul className={s.list}>
            {item.features.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className={`${s.container} ${s.section} ${s.split}`}>
        <Blueprint />
        <div>
          <Eyebrow>What takes shape</Eyebrow>
          <h2>
            Clear outputs.
            <br />A shared direction.
          </h2>
          <ul className={s.list}>
            {item.deliverables.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className={`${s.wash} ${s.section}`}>
        <div className={`${s.container} ${s.split}`}>
          <div>
            <Eyebrow>The approach</Eyebrow>
            <h2>
              Consider the whole
              <br />
              experience.
            </h2>
          </div>
          <p className={s.bodyCopy}>
            We agree on the scope and constraints, explore the important
            decisions in design, and build in reviewable stages. The technology
            follows the product’s needs. Release planning and handover are part
            of the conversation from the start.
          </p>
        </div>
      </section>
      <section className={`${s.container} ${s.section} ${s.split}`}>
        <div>
          <Eyebrow>From the portfolio</Eyebrow>
          <h2>
            See the thinking
            <br />
            in practice.
          </h2>
        </div>
        <ProjectCard project={project} />
      </section>
      <section className={`${s.container} ${s.split}`}>
        <h2>
          A few useful
          <br />
          answers.
        </h2>
        <FAQ items={item.faqs} />
      </section>
      <ConnectCTA />
    </>
  );
}
