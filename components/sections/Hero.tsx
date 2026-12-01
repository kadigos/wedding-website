"use client";

import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { wedding } from "@/src/config/wedding";
import { useLanguage } from "@/src/i18n/LanguageProvider";

export function Hero() {
  const { text } = useLanguage();
  const date = new Date(`${wedding.date}T19:30:00`).toLocaleDateString(text.dateLocale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="hero" id="home" aria-labelledby="couple-names">
      <Header />
      <Container className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> {text.heroEyebrow} <span className="eyebrow-line" /></p>
        <h1 id="couple-names">{text.partnerOne}<span className="ampersand">&amp;</span>{text.partnerTwo}</h1>
        <p className="hero-date">{date}</p>
        <a className="scroll-cue" href="#details" aria-label={text.scrollToDetails}><span>↓</span></a>
      </Container>
      <span className="hero-orbit orbit-one" aria-hidden="true" />
      <span className="hero-orbit orbit-two" aria-hidden="true" />
    </section>
  );
}
