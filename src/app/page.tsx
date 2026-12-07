import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { projectsData } from "@/data/projectsData";
import { capabilities } from "@/data/capabilities";
import { stages } from "@/data/site";
import { Action, Arrow, Eyebrow, ConnectCTA } from "@/components/ui/Elements";
import { Blueprint, ProjectCard } from "@/components/sections/Work";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Software, design & automation",
  "Thoughtful interfaces and practical engineering. Explore GravexyaCore’s websites, platforms, and business automation.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className={`${s.container} ${s.hero}`}>
        <div className={s.heroTop}>
          <Eyebrow>Independent thinking. Connected delivery.</Eyebrow>
          <span>Chennai, India / Working everywhere</span>
        </div>
        <h1>
          Good ideas deserve
          <span>
            {" "}
            <em>better software.</em>
          </span>
        </h1>
        <div className={s.heroBottom}>
          <div>
            <p>
              We bring design and engineering together to build websites,
              digital products, and workflows that make sense for your business.
            </p>
            <div className={s.actions}>
              <Action href="/lets-connect">Let’s build something</Action>
              <Action href="/portfolio" secondary>
                Explore our work
              </Action>
            </div>
          </div>
          <Blueprint />
        </div>
        <div className={s.trust}>
          <p>
            A few teams
            <br />
            we’ve built for
          </p>
          <div className={s.trustLogos}>
            {[
              { logo: "/SLF LOGO-01.png", name: "Sri Logeshwari Fabricators" },
              { logo: "/sath-logo.png", name: "Sathsangama" },
              { logo: "/last_logo.png", name: "Last Try Academy" },
            ].map((client) => (
              <div className={s.trustItem} key={client.name}>
                <Image src={client.logo} alt="" width={48} height={38} />
                <span>{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${s.container} ${s.section}`}>
        <div className={s.sectionHead}>
          <div>
            <Eyebrow>Selected work / 01</Eyebrow>
            <h2>
              Real businesses.
              <br />
              Useful digital experiences.
            </h2>
          </div>
          <Link className={s.textLink} href="/portfolio">
            All projects <Arrow />
          </Link>
        </div>
        <div className={s.projectGrid}>
          {projectsData.slice(0, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <section className={`${s.dark} ${s.section}`}>
        <div className={s.container}>
          <div className={s.sectionHead}>
            <div>
              <Eyebrow>What we bring / 02</Eyebrow>
              <h2>
                From the first question
                <br />
                to the finished product.
              </h2>
            </div>
            <Link className={s.textLink} href="/services">
              Explore services <Arrow />
            </Link>
          </div>
          <div className={s.capabilityGrid}>
            {capabilities.map((cap, i) => (
              <Link
                className={s.capability}
                key={cap.id}
                href={`/services#${cap.id}`}
              >
                <span>0{i + 1}</span>
                <h3>{cap.name}</h3>
                <p>{cap.description}</p>
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={`${s.container} ${s.section}`}>
        <div className={s.sectionHead}>
          <div>
            <Eyebrow>The way forward / 03</Eyebrow>
            <h2>
              Less mystery.
              <br />
              More forward motion.
            </h2>
          </div>
          <Link className={s.textLink} href="/how-it-works">
            Our process <Arrow />
          </Link>
        </div>
        <div className={s.processGrid}>
          {stages.map((stage, i) => (
            <div className={s.processTile} key={stage.title}>
              <span>0{i + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          ))}
        </div>
      </section>
      <ConnectCTA />
    </>
  );
}
