import { Intro, ConnectCTA } from "@/components/ui/Elements";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Selected work",
  "Client platforms, cultural portals, learning experiences, and business dashboards from GravexyaCore.",
  "/portfolio",
);
export default function Portfolio() {
  return (
    <>
      <Intro
        label="Selected work"
        title="Different challenges."
        accent="Considered solutions."
        description="A closer look at the platforms and experiences we’ve helped bring to life."
      />
      <section className={s.container} aria-label="Projects">
        <h2 className="sr-only">Project collection</h2>
        <PortfolioGrid />
      </section>
      <ConnectCTA />
    </>
  );
}
