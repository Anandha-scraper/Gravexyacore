import { stages } from "@/data/site";
import { Intro, Eyebrow, ConnectCTA } from "@/components/ui/Elements";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "How it works",
  "A clear path through discovery, design, development, quality assurance, and launch.",
  "/how-it-works",
);
export default function Process() {
  return (
    <>
      <Intro
        label="Our process"
        title="A clear path."
        accent="Built together."
        description="You should know what’s happening, what comes next, and where your input makes the difference."
      />
      <div className={`${s.container} ${s.processLayout}`}>
        <nav className={s.processIndex} aria-label="Process stages">
          {stages.map((stage, i) => (
            <a key={stage.title} href={`#stage-${i + 1}`}>
              <span>0{i + 1}</span>
              {stage.title}
            </a>
          ))}
        </nav>
        <div>
          {stages.map((stage, i) => (
            <section
              className={s.stage}
              id={`stage-${i + 1}`}
              key={stage.title}
            >
              <Eyebrow>Phase 0{i + 1}</Eyebrow>
              <h2>{stage.title}</h2>
              <p>{stage.description}</p>
              <div className={s.stagePanel}>
                <div>
                  <h3>What takes shape</h3>
                  <ul>
                    {stage.deliverables.map((v) => (
                      <li key={v}>↗ {v}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Your part</h3>
                  <p>{stage.client}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
      <ConnectCTA />
    </>
  );
}
