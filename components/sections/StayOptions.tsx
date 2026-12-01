"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { stayOptions } from "@/src/config/stay-options";
import { useLanguage } from "@/src/i18n/LanguageProvider";

function formatDrive(minutes: number, text: ReturnType<typeof useLanguage>["text"]) {
  const duration = minutes >= 60
    ? `${Math.floor(minutes / 60)} ${text.hourShort}${minutes % 60 ? ` ${minutes % 60} ${text.minuteShort}` : ""}`
    : `${minutes} ${text.minuteShort}`;
  return `${duration} ${text.byCar}`;
}

export function StayOptions() {
  const { language, text } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = stayOptions[selectedIndex];
  const selectedName = language === "el" ? selected.nameEl : selected.nameEn;
  const mapUrl = `https://maps.google.com/maps?q=${selected.latitude},${selected.longitude}&z=13&output=embed`;

  return (
    <section className="stay-section" id="stay" aria-labelledby="stay-title">
      <Container>
        <div className="section-intro stay-intro">
          <p className="eyebrow">{text.stayEyebrow}</p>
          <h2 id="stay-title">{text.stayTitle}</h2>
          <p>{text.stayIntro}</p>
        </div>
        <div className="stay-layout">
          <div className="stay-options" role="group" aria-label={text.stayOptionsLabel}>
            {stayOptions.map((option, index) => {
              const name = language === "el" ? option.nameEl : option.nameEn;
              return (
                <article className={`stay-card${selectedIndex === index ? " is-selected" : ""}`} key={option.key}>
                  <button className="stay-select" type="button" aria-pressed={selectedIndex === index} onClick={() => setSelectedIndex(index)}>
                    <span className="map-pin-number" aria-hidden="true">{index + 1}</span>
                    <span className="stay-name">{name}</span>
                  </button>
                  <div className="stay-routes">
                    <div className="stay-route"><span>{text.toCeremony}</span><span>~ {formatDrive(option.ceremonyMinutes, text)} · {option.ceremonyKilometers} {text.kilometersShort}</span></div>
                    <div className="stay-route"><span>{text.fromVenue}</span><span>~ {formatDrive(option.returnMinutes, text)} · {option.returnKilometers} {text.kilometersShort}</span></div>
                  </div>
                  <a className="directions-link stay-map-link" href={option.googleMapsUrl} target="_blank" rel="noreferrer">
                    {text.viewPlace} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              );
            })}
          </div>
          <div className="map-frame stay-map-frame">
            <iframe
              className="google-map"
              title={`${text.mapTitle}: ${selectedName}`}
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="map-credit">© Google</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
