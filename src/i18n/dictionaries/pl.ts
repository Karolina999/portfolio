import type { Dictionary } from "./en";

export const pl: Dictionary = {
  meta: {
    title: "Karolina Średniawa – Frontend Developer",
    description:
      "Od ponad 4 lat tworzę interfejsy webowe, w których czysty kod spotyka się z dbałością o design.",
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
    text: "Od ponad 4 lat tworzę interfejsy webowe, w których czysty kod spotyka się z dbałością o design.",
    status: "Otwarta na oferty pracy",
    location: "Bielsko-Biała, Polska",
    seeWork: "Poznaj moje projekty",
    getInTouch: "Napisz do mnie",
    ring: "FRONTEND ✦ REACT ✦ TYPESCRIPT ✦ NEXT.JS ✦",
  },
  about: {
    strip: [
      "React",
      "TypeScript",
      "Next.js",
      "Czytelny kod",
      "Dbałość o detale",
      "UI/UX",
      "Tailwind CSS",
      "Storybook",
    ],
    eyebrow: "O mnie",
    title: "Kod z",
    emphasis: "wyczuciem estetyki.",
    lead: "Jestem frontend developerką z ponad 4-letnim doświadczeniem komercyjnym w tworzeniu aplikacji webowych. Zdobywałam je przy rozwoju platformy CI/CD Buddy Works, gdzie specjalizowałam się w **React**, **TypeScript** i **Next.js**.",
    text: "Zależy mi na tym, żeby kod był dopracowany, czytelny i łatwy w utrzymaniu.",
    stats: {
      experience: "lata komercyjnego doświadczenia we frontendzie",
      english: "angielski, poziom zaawansowany",
    },
    photos: {
      selfie: {
        caption: "to ja!",
        alt: "Karolina na szlaku we mgle",
      },
      dunes: {
        caption: "w podróży",
        alt: "Karolina na piaszczystych wydmach",
      },
      rocks: {
        caption: "po godzinach",
        alt: "Karolina na wulkanicznych skałach",
      },
    },
    design: {
      title: "Zanim pojawił się kod, był design.",
      text: "Z wykształcenia jestem technikiem cyfrowych procesów graficznych, znam podstawy kompozycji i typografii. Dzięki temu w każdym interfejsie, który tworzę, dbam o wizualną spójność i detale.",
    },
    notes: [
      {
        title: "Samodzielność i rzetelność",
        text: "Biorę zadanie i doprowadzam je do końca.",
      },
      {
        title: "Dbałość o jakość",
        text: "Piszę kod z myślą o osobie, która przeczyta go po mnie.",
      },
      {
        title: "Wyczucie UI/UX",
        text: "Zwracam uwagę na odstępy, hierarchię i spójność.",
      },
      {
        title: "Otwartość na nowe technologie",
        text: "Chętnie poznaję nowe narzędzia, a z AI korzystam na co dzień.",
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
      note: "pierwsze miesiące łączyłam ze studiami",
      dutiesTitle: "Czym się zajmowałam",
      lead: "Rozwój frontendu platformy CI/CD Buddy Works.",
      duties: [
        "Tworzenie nowych widoków i komponentów interfejsu w **React**, **TypeScript** i **Next.js**.",
        "Budowanie responsywnych interfejsów w **SCSS** i **Tailwind CSS** na podstawie projektów w **Figmie**.",
        "Integracja aplikacji z **REST API**.",
        "Testy jednostkowe w **Jest** i dokumentacja komponentów w **Storybooku**.",
        "Refaktoryzacja kodu i poprawa jego czytelności.",
        "Współpraca z zespołami backendowymi, UX/UI i QA.",
      ],
    },
    university: {
      kind: "Studia",
      title: "Studia inżynierskie z informatyki",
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
      title: "To, co",
      emphasis: "stworzyłam.",
    },
    previous: "Poprzedni projekt",
    next: "Następny projekt",
    viewOnGithub: "Zobacz na GitHubie",
    seeProject: "Zobacz szczegóły",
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
        text: "Moje miejsce w sieci w klimacie notatnika. Napisane w Next.js i TypeScript, po polsku i angielsku, z myślą o dostępności.",
      },
    },
    seeAll: "Zobacz wszystkie projekty",
  },
  allProjects: {
    metaTitle: "Wszystkie projekty",
    title: "Wszystkie moje",
    emphasis: "projekty.",
    lead: "Zobacz, jak działają i z czego są zbudowane.",
    more: {
      title: "Więcej na GitHubie",
      text: "Kod projektów znajdziesz na moim profilu na GitHubie.",
      open: "Otwórz GitHub",
    },
  },
  projectDetails: {
    features: "Najważniejsze funkcje",
    technologies: "Technologie",
    inside: "Jak to działa",
    screens: "Zrzuty ekranu",
    items: {
      culinaryPlanner: {
        lead: "Aplikacja webowa z mojej pracy inżynierskiej. Pomaga odpowiedzieć na dwa codzienne pytania: co ugotować i co kupić.",
        demoNote:
          "Nie ma wersji demo: aplikacja potrzebuje własnego serwera i bazy danych.",
        features: [
          "Wyszukiwarka przepisów z filtrami kategorii, trudności i liczby porcji",
          "Planer dnia z pięcioma posiłkami, do których dodaje się przepisy lub pojedyncze produkty",
          "Lista zakupów tworzona z zaplanowanego dnia jednym kliknięciem",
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
            title: "Walidacja formularzy",
            text: "Formik i Yup sprawdzają formularze, także listy składników i kroków o dowolnej długości.",
          },
        ],
        screens: [
          "przepis ze składnikami i krokami",
          "strona główna",
          "wyszukiwanie przepisów",
          "dodawanie przepisu",
          "listy zakupów",
          "produkty na liście",
          "wersja na telefon",
        ],
        related: {
          title: "A co z backendem?",
          text: "Dane pochodzą z API, które również napisałam w ramach pracy inżynierskiej.",
          open: "Zobacz, jak powstał backend",
        },
      },
      culinaryApi: {
        lead: "Serwerowa część mojej pracy inżynierskiej. Przechowuje przepisy, plany posiłków, listy zakupów i konta oraz udostępnia je aplikacji webowej.",
        demoNote:
          "Nie ma wersji demo: API potrzebuje własnego serwera i bazy danych.",
        features: [
          "Endpointy dla przepisów, planów posiłków, list zakupów, ulubionych i recenzji",
          "Logowanie z tokenami JWT i hasła haszowane algorytmem BCrypt",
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
        lead: "Strona, którą właśnie oglądasz. Opowiada o mnie w formie notatnika, a jej wygląd możesz dopasować do siebie.",
        features: [
          "Wersja polska i angielska",
          "Jasny i ciemny motyw, dobierany do ustawień urządzenia, z możliwością zmiany",
          "Opcje dostępności: wysoki kontrast, prosta czcionka, większy tekst i mniej animacji, żeby każdy mógł wygodnie korzystać ze strony",
          "Responsywny układ dopasowany do telefonów, tabletów i dużych ekranów",
        ],
        inside: [
          {
            title: "Szybkie ładowanie",
            text: "Next.js generuje wszystkie strony już podczas budowania projektu, więc serwer od razu wysyła gotową treść.",
          },
          {
            title: "Kolory w jednym miejscu",
            text: "Wszystkie kolory to zmienne CSS. Do zmiany motywu wystarcza jeden atrybut strony, bez ponownego renderowania.",
          },
          {
            title: "Automatyczna kontrola jakości",
            text: "Przy każdej zmianie GitHub Actions sprawdza formatowanie, typy i styl kodu, uruchamia testy, także w prawdziwej przeglądarce, oraz buduje stronę, Storybook i obraz Dockera.",
          },
        ],
        screens: [
          "strona główna",
          "ciemny motyw",
          "sekcja z doświadczeniem",
          "sekcja z technologiami",
        ],
      },
    },
  },
  stack: {
    heading: {
      eyebrow: "Technologie i narzędzia",
      title: "Z czym pracuję",
      emphasis: "na co dzień.",
    },
    groups: {
      languages: "Języki programowania",
      frameworks: "Frameworki i biblioteki",
      styling: "Stylowanie",
      api: "API i uwierzytelnianie",
      forms: "Formularze i walidacja",
      testing: "Testy i dokumentacja",
      tools: "Narzędzia",
      design: "Design i organizacja pracy",
      ai: "Narzędzia AI",
    },
    core: "główna technologia",
    aiNote:
      "Korzystam z Claude Code jako wsparcia w codziennej pracy: przy analizie kodu, refaktoryzacji, debugowaniu i wdrażaniu nowych funkcjonalności.",
  },
  contact: {
    sayHi: "odezwij się!",
    title: "Stwórzmy coś",
    emphasis: "razem.",
    workMode:
      "Mieszkam w Bielsku-Białej. Interesuje mnie praca zdalna lub hybrydowa, mogę zacząć od zaraz.",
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
  notFound: {
    eyebrow: "Błąd 404",
    title: "Tej strony",
    emphasis: "nie ma.",
    text: "W adresie mogła się pojawić literówka albo strona została przeniesiona.",
    home: "Wróć na stronę główną",
    projects: "Zobacz moje projekty",
  },
  footer: {
    viewAsMarkdown: "Zobacz jako Markdown",
    backToTop: "Do góry",
    credit: "Zaprojektowane i napisane w Bielsku-Białej",
  },
};
