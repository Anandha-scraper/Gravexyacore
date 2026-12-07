import Link from "next/link";
import { Intro, Eyebrow } from "@/components/ui/Elements";
import InquiryForm from "@/components/sections/InquiryForm";
import { servicesData } from "@/data/servicesData";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Let’s Connect",
  "Share a project brief with GravexyaCore. Tell us about your idea, the help you need, and your timeline.",
  "/lets-connect",
);
export default async function Connect({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const valid = servicesData.some((v) => v.slug === service) ? service : "";
  return (
    <>
      <Intro
        label="Let’s Connect"
        title="The next thing"
        accent="starts with a hello."
        description="Tell us a little about the project. We’ll use your brief to start a conversation about the right next step."
      />
      <section className={`${s.container} ${s.contactLayout}`}>
        <div>
          <Eyebrow>From idea to a shared direction</Eyebrow>
          <h2 className={s.sectionTitle}>
            A few details.
            <br />A useful start.
          </h2>
          <ul className={s.list}>
            <li>Tell us who you are and what you need.</li>
            <li>Share the project, timeline, and any constraints.</li>
            <li>Review your brief before it goes to our team.</li>
          </ul>
          <div className={s.contactNote}>
            Prefer a direct conversation?
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <Link
              className={s.textLink}
              href="/contact"
              style={{ marginTop: 18 }}
            >
              All contact details ↗
            </Link>
          </div>
        </div>
        <InquiryForm
          initialService={valid}
          services={servicesData.map(({ slug, title }) => ({ slug, title }))}
        />
      </section>
    </>
  );
}
