import type { Metadata } from "next";
import { LanguageProvider } from "@/src/i18n/LanguageProvider";
import { translations } from "@/src/i18n/translations";
import "./globals.css";

export const metadata: Metadata = {
  title: translations.en.pageTitle,
  description: translations.en.pageDescription,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
