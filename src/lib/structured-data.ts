import portrait from "@/assets/photos/portrait.webp";
import { profiles } from "@/components/contact/contact-data";
import { JOB_TITLE } from "@/components/experience/experience-data";
import { stackGroups } from "@/components/stack/stack-data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteName, siteUrl } from "./site";

/** Facts about Karolina in the schema.org format, for search engines and AI. */
export function profilePage(locale: Locale) {
  const { title, description } = getDictionary(locale).meta;
  const url = `${siteUrl}/${locale}`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: title,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      // The same in every language, so both pages describe one person.
      "@id": `${siteUrl}/#karolina`,
      name: siteName,
      url,
      image: `${siteUrl}${portrait.src}`,
      jobTitle: JOB_TITLE,
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bielsko-Biała",
        addressCountry: "PL",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Uniwersytet Bielsko-Bialski",
        alternateName: "Akademia Techniczno-Humanistyczna w Bielsku-Białej",
      },
      knowsLanguage: ["pl", "en"],
      knowsAbout: stackGroups.flatMap(({ technologies }) => technologies),
      sameAs: profiles.map(({ href }) => href),
    },
  };
}
