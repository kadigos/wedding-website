"use client";

import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/src/i18n/LanguageProvider";

export function Header() {
  const { language, setLanguage, text } = useLanguage();

  return (
    <header className="site-header">
      <Container className="header-inner">
        <a className="wordmark" href="#home" aria-label={text.wordmarkLabel}>
          {text.partnerOne[0]} <span>&</span> {text.partnerTwo[0]}
        </a>
        <div className="header-actions">
          <a className="header-link" href="#celebration">{text.navCelebration} <span aria-hidden="true">↗</span></a>
          <div className="language-switch" role="group" aria-label={text.languageLabel}>
            {(["en", "el"] as const).map((option) => (
              <button key={option} type="button" className={language === option ? "active" : ""} aria-label={option === "en" ? text.englishLanguage : text.greekLanguage} aria-pressed={language === option} onClick={() => setLanguage(option)}>
                {option === "en" ? "EN" : "ΕΛ"}
              </button>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}
