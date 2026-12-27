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
    breadcrumbs: "Ścieżka nawigacji",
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
      lead: "Rozwój frontendu platformy CI/CD Buddy Works.",
      duties: [
        "Tworzenie nowych widoków i komponentów interfejsu w React i TypeScript.",
        "Budowanie responsywnych interfejsów na podstawie projektów graficznych.",
        "Testy jednostkowe oraz dokumentowanie komponentów.",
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
      placeholderOne: {
        kind: "Lorem ipsum · dolor",
        title: "Lorem ipsum dolor",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      placeholderTwo: {
        kind: "Lorem ipsum · amet",
        title: "Consectetur elit",
        text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      },
    },
    seeAll: "Zobacz wszystkie projekty",
  },
  allProjects: {
    metaTitle: "Wszystkie projekty",
    title: "Wszystkie moje",
    emphasis: "projekty.",
    lead: "Moje własne projekty w jednym miejscu.",
    more: {
      title: "Więcej na GitHubie",
      text: "Mniejsze eksperymenty i przykłady kodu znajdziesz na moim profilu GitHub.",
      open: "Otwórz GitHub",
    },
  },
  stack: {
    heading: {
      eyebrow: "Technologie i narzędzia",
      title: "Mój codzienny",
      emphasis: "warsztat.",
    },
    groups: {
      languages: "Języki",
      frameworks: "Frameworki i biblioteki",
      styling: "Stylowanie",
      api: "API i autoryzacja",
      forms: "Formularze i walidacja",
      testing: "Testy i dokumentacja",
      tools: "Narzędzia",
      design: "Design i organizacja pracy",
      ai: "Narzędzia AI",
    },
    aiNote:
      "Korzystam z Claude Code jako wsparcia w codziennej pracy: przy analizie kodu, refaktoryzacji, debugowaniu i wdrażaniu nowych funkcjonalności.",
  },
  contact: {
    sayHi: "odezwij się!",
    title: "Stwórzmy coś",
    emphasis: "razem.",
    workMode: "Mieszkam w Bielsku-Białej, chętnie pracuję zdalnie i hybrydowo.",
    write: "Napisz do mnie",
    email: "E-mail",
    copy: "Kopiuj e-mail",
    copied: "Skopiowano!",
  },
  footer: {
    backToTop: "Do góry",
    credit: "Zaprojektowane i zbudowane z dbałością w Bielsku-Białej",
  },
};
