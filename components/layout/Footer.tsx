"use client";

import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/src/i18n/LanguageProvider";

export function Footer() {
  const { text } = useLanguage();
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>{text.footerLove}, {text.partnerOne} &amp; {text.partnerTwo}</p>
        <a href="#home">{text.navHome} ↑</a>
      </Container>
    </footer>
  );
}
