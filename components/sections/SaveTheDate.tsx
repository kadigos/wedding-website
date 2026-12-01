"use client";

import { Container } from "@/components/ui/Container";
import { wedding } from "@/src/config/wedding";
import { useLanguage } from "@/src/i18n/LanguageProvider";

export function SaveTheDate() {
  const { text } = useLanguage();
  const date = new Date(`${wedding.date}T19:30:00`).toLocaleDateString(text.dateLocale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <section className="details-section" id="details" aria-labelledby="details-title">
        <Container className="details-grid">
          <div className="details-heading">
            <p className="eyebrow">{text.saveTheDate}</p>
            <h2 id="details-title">{text.detailsHeading.split("\n").map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h2>
            <span className="small-flourish" aria-hidden="true">✳</span>
          </div>
          <div className="details-copy">
            <p className="welcome">{text.welcome}</p>
            <div className="detail-row">
              <span className="detail-label">{text.when}</span>
              <span className="detail-value">{date}</span>
            </div>
            {wedding.city && (
              <div className="detail-row">
                <span className="detail-label">{text.where}</span>
                <span className="detail-value">{text.city}</span>
              </div>
            )}
            <p className="details-note">{text.formalInvitation}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
