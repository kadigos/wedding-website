"use client";

import { Container } from "@/components/ui/Container";
import { wedding } from "@/src/config/wedding";
import { useLanguage } from "@/src/i18n/LanguageProvider";

function formatWeddingDate(locale: string) {
  return new Date(`${wedding.date}T19:30:00`).toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function directionsHref(details: typeof wedding.ceremony) {
  const destination = details.latitude !== null && details.longitude !== null
    ? `${details.latitude},${details.longitude}`
    : details.address || details.venue;
  if (!destination) return details.googleMapsUrl || undefined;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function EventSchedule() {
  const { text } = useLanguage();
  const events = [
    { number: "01", title: text.ceremony, details: wedding.ceremony, venue: text.ceremonyVenue, address: text.ceremonyAddress },
    { number: "02", title: text.celebrationDinner, details: wedding.celebration, venue: text.dinnerVenue, address: text.dinnerAddress },
  ];

  return (
    <section className="schedule-section" id="celebration" aria-labelledby="schedule-title">
      <Container>
        <div className="section-intro">
          <p className="eyebrow">{text.scheduleEyebrow}</p>
          <h2 id="schedule-title">{text.scheduleTitle}</h2>
          <p className="schedule-date">{formatWeddingDate(text.dateLocale)}</p>
        </div>
        <div className="event-list">
          {events.map((event) => (
            <article className="event-card" key={event.number}>
              <span className="event-number" aria-hidden="true">{event.number}</span>
              <div>
                <h3>{event.title}</h3>
                <p className="event-time">{event.details.time || text.timeToBeAnnounced}</p>
                <p className="event-venue">{event.details.venue ? event.venue : text.venueToBeAnnounced}</p>
                {event.details.address && <p className="event-address">{event.address}</p>}
                {directionsHref(event.details) && (
                  <a className="directions-link event-directions" href={directionsHref(event.details)} target="_blank" rel="noreferrer">
                    {text.getDirections} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
