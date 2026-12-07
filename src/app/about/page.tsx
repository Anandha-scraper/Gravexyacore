import { Intro, Eyebrow, ConnectCTA } from "@/components/ui/Elements";
import { Blueprint, ProjectCard } from "@/components/sections/Work";
import { projectsData } from "@/data/projectsData";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "About the studio",
  "GravexyaCore brings design and engineering together around practical business problems. Based in Chennai, India.",
  "/about",
);
export default function About() {
  return (
    <>
      <Intro
        label="The studio / Chennai, India"
        title="Thoughtful by design."
        accent="Practical by nature."
        description="We’re GravexyaCore. We bring interfaces, software, and automation together around the way your business works."
      />
      <section className={`${s.container} ${s.split}`}>
        <Blueprint />
        <div>
          <Eyebrow>One connected approach</Eyebrow>
          <h2>
            The details connect.
            <br />
            So should the work.
          </h2>
          <p className={s.bodyCopy} style={{ marginTop: 24 }}>
            A good interface and a useful system should grow together. We
            connect the early questions, design decisions, and engineering work
            so the finished product makes sense as a whole.
          </p>
          <p className={s.bodyCopy} style={{ marginTop: 18 }}>
            Our portfolio spans fabrication, community organizations, learning,
            and internal operations. Each project starts with its own workflows,
            people, and constraints.
          </p>
        </div>
      </section>
      <section className={`${s.container} ${s.section}`}>
        <Eyebrow>How we think</Eyebrow>
        <div className={s.values}>
          {[
            {
              title: "Clarity before complexity.",
              text: "Agree on the problem and the scope before adding features. A clear first version gives the project a useful direction.",
            },
            {
              title: "Care in the details.",
              text: "Readable interfaces, considered interactions, maintainable code, and a release process that fits the project.",
            },
            {
              title: "Built for the handover.",
              text: "Discuss ownership, documentation, and ongoing operation early. The product needs to make sense after launch too.",
            },
          ].map((v, i) => (
            <div className={s.value} key={v.title}>
              <span>0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={`${s.wash} ${s.section}`}>
        <div className={s.container}>
          <div className={s.sectionHead}>
            <div>
              <Eyebrow>Our work, in context</Eyebrow>
              <h2>
                Different worlds.
                <br />
                The same care.
              </h2>
            </div>
          </div>
          <div className={s.projectGrid}>
            {projectsData.slice(2).map((v) => (
              <ProjectCard project={v} key={v.slug} />
            ))}
          </div>
        </div>
      </section>
      <ConnectCTA />
    </>
  );
}
