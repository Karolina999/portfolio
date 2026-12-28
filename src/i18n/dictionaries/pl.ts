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
  cv: {
    download: "Pobierz CV",
    downloadPdf: "Pobierz CV (PDF)",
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
    seeProject: "Zobacz projekt",
    items: {
      culinaryPlanner: {
        kind: "Praca inżynierska 2023 · Frontend",
        title: "Culinary Planner",
        text: "Aplikacja webowa do planowania posiłków, dzielenia się przepisami i tworzenia list zakupów, napisana w Next.js i TypeScript.",
      },
      culinaryApi: {
        kind: "Praca inżynierska 2023 · Backend",
        title: "Culinary Planner API",
        text: "REST API, z którego korzysta Culinary Planner: przepisy, plany posiłków, listy zakupów i konta. Napisane w ASP.NET.",
      },
      portfolio: {
        kind: "Projekt własny · 2026",
        title: "Portfolio",
        text: "Strona, którą właśnie oglądasz: dwa języki, jasny i ciemny motyw, opcje dostępności i automatyczne testy.",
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
  projectDetails: {
    features: "Co potrafi",
    technologies: "Technologie",
    inside: "Jak to działa",
    screens: "Zajrzyj do środka",
    items: {
      culinaryPlanner: {
        lead: "Aplikacja webowa z mojej pracy inżynierskiej. Pomaga odpowiedzieć na dwa codzienne pytania: co ugotować i co kupić.",
        features: [
          "Wyszukiwarka przepisów z filtrami kategorii, trudności i liczby osób",
          "Planer dnia z pięcioma posiłkami, do których dodaje się przepisy lub pojedyncze produkty",
          "Lista zakupów tworzona z zaplanowanego dnia jednym przyciskiem",
          "Dodawanie i edycja przepisów ze składnikami i krokami",
          "Konta, ulubione przepisy i recenzje",
        ],
        inside: [
          {
            title: "Typy prosto z API",
            text: "Orval czyta opis backendu ze Swaggera i generuje typy TypeScript, więc obie strony opisują dane tak samo.",
          },
          {
            title: "Jedno miejsce na zapytania",
            text: "Każde zapytanie przechodzi przez wspólnego klienta axios. Dodaje on token logowania i otwiera stronę logowania, gdy sesja wygaśnie.",
          },
          {
            title: "Formularze, które się sprawdzają",
            text: "Formik i Yup sprawdzają formularze, także listy składników i kroków o dowolnej długości.",
          },
        ],
        screens: [
          "przepis ze składnikami i krokami",
          "wyszukiwanie przepisów",
          "dodawanie przepisu",
          "listy zakupów",
        ],
        related: {
          title: "A co z backendem?",
          text: "Dane pochodzą z API, które też napisałam w ramach pracy inżynierskiej.",
          open: "Zobacz, jak powstał backend",
        },
      },
      culinaryApi: {
        lead: "Serwerowa część mojej pracy inżynierskiej. Przechowuje przepisy, plany posiłków, listy zakupów i konta oraz udostępnia je aplikacji webowej.",
        features: [
          "Endpointy dla przepisów, planów posiłków, list zakupów, ulubionych i recenzji",
          "Logowanie z tokenami JWT i hasła haszowane w BCrypt",
          "Oceny przepisów liczone z recenzji użytkowników",
          "Interaktywna dokumentacja API w Swaggerze",
        ],
        inside: [
          {
            title: "Wzorzec repozytorium",
            text: "Kontrolery korzystają z interfejsów, a zapytania do bazy są w osobnych repozytoriach. Każda część ma jedno zadanie.",
          },
          {
            title: "Baza tworzona z kodu",
            text: "Bazę opisują klasy w C#. Entity Framework Core tworzy z nich tabele, a każdą zmianę zapisuje jako migrację.",
          },
          {
            title: "Osobne modele API",
            text: "AutoMapper zamienia modele z bazy na DTO, więc kształt API nie zależy od kształtu tabel.",
          },
        ],
        screens: ["12 tabel utworzonych z klas w C#"],
        related: {
          title: "A co z frontendem?",
          text: "Z API korzysta aplikacja webowa napisana w Next.js.",
          open: "Zobacz, jak powstał frontend",
        },
      },
      portfolio: {
        lead: "Ta strona. Chciałam, żeby przypominała notatnik, a nie szablon, i żeby każdemu dobrze się z niej korzystało.",
        features: [
          "Wersja polska i angielska, każda pod własnym adresem",
          "Jasny i ciemny motyw, zapamiętywany między wizytami",
          "Wysoki kontrast, prosta czcionka, większy tekst i mniej ruchu",
          "Układ dopasowany do telefonów, tabletów i dużych ekranów",
        ],
        inside: [
          {
            title: "Strony gotowe z góry",
            text: "Next.js buduje wszystkie strony w obu językach z wyprzedzeniem. Do przeglądarki trafia tylko kod części interaktywnych.",
          },
          {
            title: "Kolory w jednym miejscu",
            text: "Wszystkie kolory to zmienne CSS. Motyw zmienia jeden atrybut strony, bez ponownego renderowania.",
          },
          {
            title: "Sprawdzane przy każdej zmianie",
            text: "GitHub Actions sprawdza formatowanie, typy i styl kodu, uruchamia testy oraz buduje stronę i Storybook.",
          },
        ],
        screens: [
          "strona główna",
          "ta sama strona w ciemnym motywie",
          "doświadczenie na kartkach papieru",
          "technologie w świetle reflektora",
        ],
      },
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
  markdown: {
    title: "Wersja Markdown",
    lead: "Ta sama treść co na stronie, jako zwykły tekst dla narzędzi AI i do skopiowania.",
    copy: "Kopiuj",
    copied: "Skopiowano!",
    download: "Pobierz .md",
    education: "Wykształcenie",
    languages: "Języki",
    languageLevels: "polski (ojczysty), angielski (C1)",
  },
  footer: {
    viewAsMarkdown: "Zobacz jako Markdown",
    backToTop: "Do góry",
    credit: "Zaprojektowane i zbudowane z dbałością w Bielsku-Białej",
  },
};
