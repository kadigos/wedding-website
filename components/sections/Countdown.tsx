"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/src/config/wedding";
import { useLanguage } from "@/src/i18n/LanguageProvider";

type TimeLeft = { days: number; hours: number; minutes: number };

function getTimeLeft(): TimeLeft {
  // The celebration date is interpreted at noon in Thessaloniki (EEST, UTC+3).
  const target = new Date(`${wedding.date}T19:30:00+03:00`).getTime();
  const remaining = Math.max(0, target - Date.now());
  const totalMinutes = Math.floor(remaining / 60_000);
  return {
    days: Math.floor(totalMinutes / (60 * 24)),
    hours: Math.floor((totalMinutes % (60 * 24)) / 60),
    minutes: totalMinutes % 60,
  };
}

export function Countdown() {
  const { text } = useLanguage();
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const update = () => setTime(getTimeLeft());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section" aria-label={text.countdownLabel}>
      <div className="countdown" aria-live="off">
        <div className="countdown-item"><span className="countdown-value">{time.days}</span><span className="countdown-label">{text.days}</span></div>
        <span className="countdown-separator" aria-hidden="true">·</span>
        <div className="countdown-item"><span className="countdown-value">{String(time.hours).padStart(2, "0")}</span><span className="countdown-label">{text.hours}</span></div>
        <span className="countdown-separator" aria-hidden="true">·</span>
        <div className="countdown-item"><span className="countdown-value">{String(time.minutes).padStart(2, "0")}</span><span className="countdown-label">{text.minutes}</span></div>
      </div>
      <p className="countdown-caption">{text.countdownCaption}</p>
    </section>
  );
}
