"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { wedding } from "@/src/config/wedding";
import { useLanguage } from "@/src/i18n/LanguageProvider";

type MapPlace = {
  name: string;
  address: string;
  lat?: number;
  lng?: number;
  googleMapsUrl?: string;
  nameEn?: string;
  nameEl?: string;
  addressEn?: string;
  addressEl?: string;
};

function mapQuery(place: MapPlace) {
  if (place.lat !== undefined && place.lng !== undefined) return `${place.lat},${place.lng}`;
  return place.address || place.googleMapsUrl || place.name || wedding.city;
}

function directionsUrl(place: MapPlace) {
  if (place.lat !== undefined && place.lng !== undefined) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${place.lat},${place.lng}`)}`;
  }
  const destination = mapQuery(place);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function PlacesMap() {
  const { language, text } = useLanguage();
  const eventLocations: MapPlace[] = [
    {
      name: text.ceremonyVenue,
      address: text.ceremonyAddress,
      lat: wedding.ceremony.latitude ?? undefined,
      lng: wedding.ceremony.longitude ?? undefined,
      googleMapsUrl: wedding.ceremony.googleMapsUrl || undefined,
    },
    {
      name: text.dinnerVenue,
      address: text.dinnerAddress,
      lat: wedding.celebration.latitude ?? undefined,
      lng: wedding.celebration.longitude ?? undefined,
      googleMapsUrl: wedding.celebration.googleMapsUrl || undefined,
    },
  ].filter((place) => place.address || place.lat !== undefined || place.googleMapsUrl);
  const extraLocations: MapPlace[] = wedding.mapLocations.map((place) => ({
    ...place,
    name: language === "el" ? place.nameEl || place.name : place.nameEn || place.name,
    address: language === "el" ? place.addressEl || place.address : place.addressEn || place.address,
  }));
  const locations: MapPlace[] = [...eventLocations, ...extraLocations];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedLocation = locations[selectedIndex];
  const query = selectedLocation ? mapQuery(selectedLocation) : text.city;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;

  return (
    <section className="places-section" id="places" aria-labelledby="places-title">
      <Container>
        <div className="section-intro places-intro">
          <p className="eyebrow">{text.findYourWay}</p>
          <h2 id="places-title">{text.placesTitle}</h2>
          <p>{text.placesIntro}</p>
        </div>
        <div className="map-layout">
          <div className="map-frame">
            <iframe
              className="google-map"
              title={`${text.mapTitle}: ${selectedLocation ? selectedLocation.name : text.city}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="map-credit">© Google</p>
          </div>
          <aside className="map-legend" aria-label={text.highlightedPlaces}>
            {locations.length ? locations.map((location, index) => (
              <article className={`map-place${selectedIndex === index ? " is-selected" : ""}`} key={`${location.name}-${index}`}>
                <button className="map-place-select" type="button" onClick={() => setSelectedIndex(index)} aria-pressed={selectedIndex === index}>
                  <span className="map-pin-number" aria-hidden="true">{index + 1}</span>
                  <span className="map-place-copy"><span className="map-place-name">{location.name}</span><span className="map-place-address">{location.address}</span></span>
                </button>
                <a className="directions-link" href={directionsUrl(location)} target="_blank" rel="noreferrer">
                  {text.getDirections} <span aria-hidden="true">↗</span>
                </a>
                {location.googleMapsUrl && <a className="place-map-link" href={location.googleMapsUrl} target="_blank" rel="noreferrer">{text.viewPlace}</a>}
              </article>
            )) : (
              <div className="map-empty">
                <span className="map-pin-mark" aria-hidden="true">⌖</span>
                <h3>{text.morePlaces}</h3>
                <p>{text.addPlace}</p>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </section>
  );
}
