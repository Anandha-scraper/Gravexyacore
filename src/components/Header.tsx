"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/data/site";
import styles from "@/styles/Header.module.css";

const links = navigation;

function RollingLabel({ label }: { label: string }) {
  return (
    <span className={styles.roll} aria-label={label}>
      {Array.from(label).map((letter, index) => (
        <span
          className={styles.letter}
          aria-hidden="true"
          key={index}
          style={{ transitionDelay: `${index * 18}ms` }}
        >
          <span>{letter === " " ? "\u00a0" : letter}</span>
          <span>{letter === " " ? "\u00a0" : letter}</span>
        </span>
      ))}
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY >= window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  return (
    <>
      <div className={styles.spacer} aria-hidden="true" />
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.bar}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="Gravexya Core home"
            onClick={() => setMenuOpen(false)}
          >
            <Image src="/logo.png" alt="" width={140} height={42} />
          </Link>
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {links.map((link) => (
              <Link className={styles.link} key={link.href} href={link.href}>
                <RollingLabel label={link.label} />
              </Link>
            ))}
            <Link
              href="/lets-connect"
              className={styles.quote}
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true" /> Let’s Connect
            </Link>
          </nav>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /> <span />
          </button>
        </div>
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          {links.map((link) => (
            <Link
              className={styles.link}
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              <RollingLabel label={link.label} />
            </Link>
          ))}
          <Link
            href="/lets-connect"
            className={styles.quote}
            onClick={() => setMenuOpen(false)}
          >
            <span aria-hidden="true" /> Let’s Connect
          </Link>
        </nav>
      </header>
    </>
  );
}
