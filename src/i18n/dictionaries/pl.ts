import type { Dictionary } from "./en";

export const pl: Dictionary = {
  meta: {
    title: "Karolina Średniawa – Frontend Developer",
    description:
      "Tworzę interfejsy webowe, w których czysty kod spotyka się z dbałością o design.",
  },
  skipToContent: "Przejdź do treści",
  nav: {
    top: "Start",
    about: "O mnie",
    experience: "Doświadczenie",
    projects: "Projekty",
    stack: "Technologie",
    contact: "Kontakt",
  },
  menu: {
    title: "Menu",
    close: "Zamknij menu",
    sections: "Sekcje strony",
    language: "Język",
    darkMode: "Tryb ciemny",
  },
  accessibility: {
    title: "Dostępność",
    open: "Opcje dostępności",
    highContrast: "Wysoki kontrast",
    reduceMotion: "Ogranicz animacje",
    plainFont: "Prosta czcionka",
    textSize: "Rozmiar tekstu",
    reset: "Przywróć domyślne",
  },
  hero: {
    greeting: "Cześć! Jestem",
    role: "frontend developer",
    text: "Tworzę interfejsy webowe, w których czysty kod spotyka się z dbałością o design.",
    status: "Szukam pracy",
    location: "Bielsko-Biała, Polska",
    seeWork: "Zobacz projekty",
    getInTouch: "Napisz do mnie",
    ring: "SZUKAM PRACY ✦ REACT ✦ TYPESCRIPT ✦ NEXT.JS ✦",
  },
  about: {
    strip: [
      "React",
      "TypeScript",
      "Next.js",
      "Czysty kod",
      "Dbałość o detale",
      "UI/UX",
      "Tailwind CSS",
      "Storybook",
    ],
    eyebrow: "O mnie",
    title: "Kod z",
    emphasis: "wyczuciem estetyki.",
    lead: "Jestem Frontend Developerką z ponad 4-letnim doświadczeniem komercyjnym w rozwoju aplikacji webowych. Doświadczenie zdobywałam przy rozwoju platformy CI/CD Buddy Works, gdzie specjalizowałam się w React, TypeScript i Next.js.",
    text: "Szczególną uwagę zwracam na jakość, czytelność i utrzymywalność kodu.",
    stats: {
      experience: "lata komercyjnego doświadczenia we frontendzie",
      english: "angielski, poziom zaawansowany",
    },
    photos: {
      selfie: {
        caption: "to ja!",
        alt: "Karolina w różowej czapce na zamglonym szlaku",
      },
      dog: {
        caption: "dobra ekipa",
        alt: "Karolina w słonecznym ogrodzie z długowłosym owczarkiem",
      },
      rocks: {
        caption: "po godzinach",
        alt: "Karolina na wulkanicznych skałach pod błękitnym niebem",
      },
    },
    design: {
      title: "Zanim pojawił się kod, był design.",
      text: "Jestem z wykształcenia technikiem cyfrowych procesów graficznych — znam podstawy kompozycji i typografii. To wyczucie wizualnej spójności i detali zostało ze mną w każdym interfejsie, który tworzę.",
    },
    notes: [
      {
        title: "Samodzielność i odpowiedzialność",
        text: "Prowadzę zadania od początku do końca.",
      },
      {
        title: "Dbałość o jakość",
        text: "Dokładne, kompletne i łatwe w utrzymaniu rozwiązania.",
      },
      {
        title: "Wyczucie UI/UX",
        text: "Zmysł estetyczny w każdym interfejsie.",
      },
      {
        title: "Otwartość na nowe technologie",
        text: "Narzędzia AI to część mojej codziennej pracy.",
      },
    ],
    previousNote: "Poprzednia notatka",
    nextNote: "Następna notatka",
  },
  experience: {
    heading: {
      eyebrow: "Doświadczenie",
      title: "Moja droga",
      emphasis: "do tej pory.",
    },
    job: {
      place: "Buddy Works · Bielsko-Biała, Polska",
      note: "pół etatu do 02.2023 w trakcie studiów, potem pełny etat",
      dutiesTitle: "Czym się zajmowałam",
      lead: "Rozwój głównej aplikacji platformy CI/CD Buddy Works oraz strony dokumentacyjnej.",
      duties: [
        "Implementacja nowych funkcjonalności, widoków i komponentów interfejsu w React i TypeScript na podstawie wymagań oraz projektów w Figmie.",
        "Tworzenie responsywnych interfejsów w SCSS i Tailwind CSS, zintegrowanych z REST API.",
        "Udział w migracji dokumentacji Next.js z Pages Router do App Router.",
        "Testy jednostkowe w Jest oraz dokumentowanie komponentów w Storybook.",
        "Refaktoryzacja kodu oraz współpraca z zespołami backendowymi, UX/UI i QA.",
      ],
    },
    university: {
      kind: "Studia",
      title: "Informatyka – studia inżynierskie",
      text: "Akademia Techniczno-Humanistyczna w Bielsku-Białej. Specjalność: Inżynieria oprogramowania.",
      note: "Od 2023 r. uczelnia działa pod nazwą Uniwersytet Bielsko-Bialski.",
      thesis: "Praca inżynierska: Culinary Planner",
      grade: "5,0",
      gradeLabel: "ocena końcowa",
    },
    school: {
      kind: "Technikum",
      title: "Technik cyfrowych procesów graficznych",
      text: "Bielska Szkoła Przemysłowa. Podstawy projektowania graficznego, kompozycji i typografii.",
    },
  },
  projects: {
    heading: {
      eyebrow: "Wybrane projekty",
      title: "Nad czym",
      emphasis: "pracowałam.",
    },
    previous: "Poprzedni projekt",
    next: "Następny projekt",
    viewOnGithub: "Zobacz na GitHubie",
    sample: "przykładowy podgląd",
    items: {
      culinaryPlanner: {
        kind: "Praca inżynierska · 2023",
        title: "Culinary Planner",
        text: "Aplikacja webowa wspierająca planowanie posiłków i zarządzanie przepisami, z klientem API generowanym przez Orval i backendem w ASP.NET.",
      },
      buddyPlatform: {
        kind: "Buddy Works · 2022 – 2026",
        title: "Platforma CI/CD Buddy",
        text: "Nowe funkcjonalności, widoki i komponenty interfejsu głównej aplikacji, tworzone na podstawie projektów w Figmie i zintegrowane z REST API.",
      },
      buddyDocs: {
        kind: "Buddy Works · Dokumentacja",
        title: "Migracja Buddy Docs",
        text: "Udział w migracji strony dokumentacyjnej w Next.js z Pages Router do App Router, z responsywnymi interfejsami w Tailwind CSS.",
      },
    },
  },
  stack: {
    eyebrow: "Technologie i narzędzia",
    title: "Mój codzienny",
    emphasis: "warsztat.",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Stwórzmy coś",
    emphasis: "razem.",
  },
  footer: {
    backToTop: "Do góry",
    credit: "Zaprojektowane i zbudowane z dbałością w Bielsku-Białej",
  },
};
