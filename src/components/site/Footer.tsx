import Image from "next/image";
import Link from "next/link";
import { site, navigation } from "@/data/site";
import { Arrow } from "@/components/ui/Elements";
import s from "@/styles/Footer.module.css";
export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <Link href="/" className={s.logo}>
          <Image
            src="/logo.png"
            alt="GravexyaCore home"
            width={220}
            height={65}
          />
        </Link>
        <div className={s.cta}>
          <p>Have something in mind?</p>
          <Link href="/lets-connect">
            Let’s make it happen <Arrow diagonal />
          </Link>
        </div>
      </div>
      <div className={s.body}>
        <div className={s.statement}>
          <p>
            Thoughtful design.
            <br />
            Practical engineering.
            <br />
            <strong>Built around your business.</strong>
          </p>
          <span>
            Software, interfaces, and automation.
            <br />
            Based in Chennai, India.
          </span>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <div className={s.links}>
            <Link href="/">Home</Link>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/lets-connect">Let’s Connect</Link>
          </div>
        </nav>
        <div className={s.contact}>
          <h2>Say hello</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <p>{site.address}</p>
        </div>
      </div>
      <div className={s.bottom}>
        <span>© {new Date().getFullYear()} GravexyaCore Technologies</span>
        <span>Design with purpose. Build with care.</span>
        <Link href="/sitemap.xml">Sitemap ↗</Link>
      </div>
    </footer>
  );
}
