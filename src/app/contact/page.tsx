import Link from "next/link";
import { Intro, Arrow } from "@/components/ui/Elements";
import InquiryForm from "@/components/sections/InquiryForm";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Contact",
  "Get in touch with GravexyaCore for questions, introductions, and project conversations.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <Intro
        label="Say hello"
        title="Good conversations"
        accent="start here."
        description="A question, an introduction, or something you’d like to explore. We’d like to hear from you."
      />
      <section className={`${s.container} ${s.contactLayout}`}>
        <div className={s.contactInfo}>
          <div>
            <h2>Email us</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <h2>Call us</h2>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </div>
          <div>
            <h2>Find us</h2>
            <p>{site.address}</p>
          </div>
          <div className={s.contactNote}>
            <p>
              Have a project in mind? Our short brief helps you share the
              important details.
            </p>
            <Link
              className={s.textLink}
              href="/lets-connect"
              style={{ marginTop: 18 }}
            >
              Start a project brief <Arrow />
            </Link>
          </div>
        </div>
        <InquiryForm contact />
      </section>
    </>
  );
}
