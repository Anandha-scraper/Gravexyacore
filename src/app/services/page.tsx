import Link from "next/link";
import { servicesData } from "@/data/servicesData";
import { capabilities } from "@/data/capabilities";
import { Intro, Eyebrow, Arrow, ConnectCTA } from "@/components/ui/Elements";
import { pageMetadata } from "@/lib/metadata";
import s from "@/styles/Site.module.css";
export const metadata = pageMetadata(
  "Services",
  "Websites, mobile applications, AI integrations, product design, and business systems shaped around your goals.",
  "/services",
);
export default function Services() {
  return (
    <>
      <Intro
        label="Our capabilities"
        title="The right expertise."
        accent="Connected."
        description="Bring us the problem. We’ll help shape the scope, design the experience, and build what comes next."
      />
      <section className={s.container}>
        {capabilities.map((cap, i) => (
          <div className={s.serviceGroup} key={cap.id} id={cap.id}>
            <div>
              <Eyebrow>0{i + 1} / Capabilities</Eyebrow>
              <h2>{cap.name}</h2>
              <p>{cap.description}</p>
            </div>
            <div>
              {servicesData
                .filter((service) => cap.services.includes(service.slug))
                .map((service) => (
                  <Link
                    className={s.serviceRow}
                    href={`/services/${service.slug}`}
                    key={service.slug}
                  >
                    <h3>
                      {service.title}
                      <Arrow diagonal />
                    </h3>
                    <p>{service.shortDesc}</p>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
      <ConnectCTA />
    </>
  );
}
