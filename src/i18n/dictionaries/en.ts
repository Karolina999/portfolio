type ProjectDetails = {
  lead: string;
  /** Says why the project cannot be tried online. */
  demoNote?: string;
  features: string[];
  inside: { title: string; text: string }[];
  /** Captions, in the order of the pictures. */
  screens: string[];
  related?: { title: string; text: string; open: string };
};

export const en = {
  meta: {
    title: "Karolina Średniawa – Frontend Developer",
    description:
      "For over 4 years I have been building web interfaces where clean code meets a careful eye for design.",
  },
  skipToContent: "Skip to content",
  nav: {
    top: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    contact: "Contact",
  },
  menu: {
    title: "Menu",
    close: "Close menu",
    sections: "Page sections",
    breadcrumbs: "Breadcrumbs",
    language: "Language",
    darkMode: "Dark mode",
  },
  accessibility: {
    title: "Accessibility",
    open: "Accessibility options",
    highContrast: "High contrast",
    reduceMotion: "Reduce motion",
    plainFont: "Plain font",
    textSize: "Text size",
    reset: "Reset",
  },
  cv: {
    download: "Download CV",
    downloadPdf: "Download CV (PDF)",
  },
  hero: {
    greeting: "Hi! I'm",
    role: "frontend developer",
    text: "For over 4 years I have been building web interfaces where clean code meets a careful eye for design.",
    status: "Open to work",
    location: "Bielsko-Biała, Poland",
    seeWork: "Explore my projects",
    getInTouch: "Get in touch",
    ring: "FRONTEND ✦ REACT ✦ TYPESCRIPT ✦ NEXT.JS ✦",
  },
  about: {
    strip: [
      "React",
      "TypeScript",
      "Next.js",
      "Readable code",
      "Attention to detail",
      "UI/UX",
      "Tailwind CSS",
      "Storybook",
    ],
    eyebrow: "About me",
    title: "A developer with a",
    emphasis: "designer's eye.",
    lead: "I'm a Frontend Developer with over four years of professional experience building web applications. I gained it developing the Buddy Works CI/CD platform, where I specialized in **React**, **TypeScript** and **Next.js**.",
    text: "I care about code quality, readability and maintainability.",
    stats: {
      experience: "years of commercial frontend experience",
      english: "English, advanced level",
    },
    photos: {
      selfie: {
        caption: "that's me!",
        alt: "Karolina on a misty trail",
      },
      dunes: {
        caption: "traveling",
        alt: "Karolina on sand dunes",
      },
      rocks: {
        caption: "off the clock",
        alt: "Karolina on volcanic rocks",
      },
    },
    design: {
      title: "Before code, there was design.",
      text: "I trained as a Digital Graphic Processes Technician, learning composition and typography. That eye for visual consistency and small details stays with me in every interface I build.",
    },
    notes: [
      {
        title: "Independent & reliable",
        text: "I take a task and see it through.",
      },
      {
        title: "Quality-focused",
        text: "I write code with its next reader in mind.",
      },
      {
        title: "UI/UX awareness",
        text: "I pay attention to spacing, hierarchy and consistency.",
      },
      {
        title: "Open to new tech",
        text: "I enjoy trying new tools, and I use AI in my daily work.",
      },
    ],
    previousNote: "Previous note",
    nextNote: "Next note",
  },
  experience: {
    heading: {
      eyebrow: "Experience",
      title: "My path",
      emphasis: "so far.",
    },
    job: {
      place: "Buddy Works · Bielsko-Biała, Poland",
      note: "I started while finishing my studies",
      dutiesTitle: "What I worked on",
      lead: "Developed the frontend of the Buddy Works CI/CD platform.",
      duties: [
        "Created new views and UI components in **React**, **TypeScript** and **Next.js**.",
        "Built responsive interfaces from **Figma** designs with **SCSS** and **Tailwind CSS**.",
        "Integrated the application with **REST APIs**.",
        "Wrote unit tests in **Jest** and documented components in **Storybook**.",
        "Refactored existing code to make it easier to read.",
        "Worked with backend, UX/UI and QA specialists.",
      ],
    },
    university: {
      kind: "University",
      title: "Bachelor of Engineering in Computer Science",
      text: "University of Technology and Humanities in Bielsko-Biała. Specialization: Software Engineering.",
      note: "Since 2023 the school has been called the University of Bielsko-Biała (Uniwersytet Bielsko-Bialski).",
      thesis: "Engineering thesis: Culinary Planner",
      grade: "5.0",
      gradeLabel: "final grade",
    },
    school: {
      kind: "Technical secondary school",
      title: "Digital Graphic Processes Technician",
      text: "Bielsko School of Industry. Fundamentals of graphic design, composition and typography.",
    },
  },
  projects: {
    heading: {
      eyebrow: "Selected projects",
      title: "Things I've",
      emphasis: "built.",
    },
    previous: "Previous project",
    next: "Next project",
    viewOnGithub: "View on GitHub",
    seeProject: "See details",
    items: {
      culinaryPlanner: {
        kind: "Engineering thesis 2023 · Frontend",
        title: "Culinary Planner",
        text: "A web application for planning meals, sharing recipes and making shopping lists, built with Next.js and TypeScript.",
      },
      culinaryApi: {
        kind: "Engineering thesis 2023 · Backend",
        title: "Culinary Planner API",
        text: "The REST API behind Culinary Planner: recipes, meal plans, shopping lists and accounts, built with ASP.NET.",
      },
      portfolio: {
        kind: "Personal project · 2026",
        title: "Portfolio",
        text: "My place on the web, styled like a notebook. Built with Next.js and TypeScript, in Polish and English, with accessibility in mind.",
      },
    },
    seeAll: "See all projects",
  },
  allProjects: {
    metaTitle: "All projects",
    title: "All my",
    emphasis: "projects.",
    lead: "See how they work and what they are built with.",
    more: {
      title: "More on GitHub",
      text: "The code of my projects is on my GitHub profile.",
      open: "Open GitHub",
    },
  },
  projectDetails: {
    features: "Key features",
    technologies: "Technologies",
    inside: "How it works",
    screens: "Screenshots",
    items: {
      culinaryPlanner: {
        lead: "The web app from my engineering thesis. It helps with two everyday questions: what to cook and what to buy.",
        demoNote:
          "There is no live demo: the app needs its own server and database.",
        features: [
          "Recipe search with filters for category, difficulty and servings",
          "A day planner with five meals, filled with recipes or individual products",
          "A shopping list made from the planned day in one click",
          "Adding and editing recipes with ingredients and steps",
          "Accounts, favorite recipes and reviews",
        ],
        inside: [
          {
            title: "Types from the API",
            text: "Orval reads the Swagger description of the backend and generates TypeScript types, so both sides describe the data in the same way.",
          },
          {
            title: "One place for requests",
            text: "Every request goes through a shared axios client. It adds the login token and opens the login page when the session has expired.",
          },
          {
            title: "Form validation",
            text: "Formik and Yup validate the forms, including lists of ingredients and steps that can have any length.",
          },
        ],
        screens: [
          "a recipe with ingredients and steps",
          "the home page",
          "searching for recipes",
          "adding a recipe",
          "shopping lists",
          "products on a list",
          "the phone version",
        ],
        related: {
          title: "And the backend?",
          text: "The data comes from an API that I also wrote for the thesis.",
          open: "See how the backend was built",
        },
      },
      culinaryApi: {
        lead: "The server side of my engineering thesis. It stores recipes, meal plans, shopping lists and accounts, and shares them with the web app.",
        demoNote:
          "There is no live demo: the API needs its own server and database.",
        features: [
          "Endpoints for recipes, meal plans, shopping lists, favorites and reviews",
          "Login with JWT tokens and passwords hashed with BCrypt",
          "Recipe ratings calculated from user reviews",
          "Interactive API documentation in Swagger",
        ],
        inside: [
          {
            title: "Repository pattern",
            text: "Controllers use interfaces, and all database queries live in separate repositories. Each part has one job.",
          },
          {
            title: "Code first",
            text: "The database is described with C# classes. Entity Framework Core creates the tables and saves every change as a migration.",
          },
          {
            title: "Separate API models",
            text: "AutoMapper turns database models into DTOs, so the shape of the API does not depend on the shape of the tables.",
          },
        ],
        screens: ["12 tables, created from C# classes"],
        related: {
          title: "And the frontend?",
          text: "The API works with a web app written in Next.js.",
          open: "See how the frontend was built",
        },
      },
      portfolio: {
        lead: "The site you are looking at. It tells you about me in the form of a notebook, and you can adjust how it looks.",
        features: [
          "Polish and English versions",
          "Light and dark theme that follows the device and can be changed",
          "Accessibility options: high contrast, a plain font, larger text and reduced motion, so everyone can use the site comfortably",
          "Responsive layout for phones, tablets and large screens",
        ],
        inside: [
          {
            title: "Fast loading",
            text: "Next.js generates every page when the project is built, so the server sends finished content right away.",
          },
          {
            title: "Colors in one place",
            text: "All colors are CSS variables. The theme changes with one attribute on the page, without rendering it again.",
          },
          {
            title: "Automated quality checks",
            text: "On every change, GitHub Actions checks formatting, types and code style, runs the tests, also in a real browser, and builds the site, Storybook and a Docker image.",
          },
        ],
        screens: [
          "the home page",
          "the dark theme",
          "the experience section",
          "the toolkit section",
        ],
      },
    } as Record<
      "culinaryPlanner" | "culinaryApi" | "portfolio",
      ProjectDetails
    >,
  },
  stack: {
    heading: {
      eyebrow: "Technologies & tools",
      title: "My everyday",
      emphasis: "toolkit.",
    },
    groups: {
      languages: "Programming languages",
      frameworks: "Frameworks & libraries",
      styling: "Styling",
      api: "APIs & auth",
      forms: "Forms & validation",
      testing: "Testing & docs",
      tools: "Developer tools",
      design: "Design & workflow",
      ai: "AI tools",
    },
    core: "core technology",
    aiNote:
      "I use Claude Code to support my daily work: code analysis, refactoring, debugging and implementing new features.",
  },
  contact: {
    sayHi: "say hi!",
    title: "Let's create something",
    emphasis: "together.",
    workMode:
      "Based in Bielsko-Biała, open to remote and hybrid work. I can start right away.",
    write: "Email me",
    email: "Email",
    copy: "Copy email",
    copied: "Copied!",
  },
  markdown: {
    title: "Markdown version",
    lead: "The same content as on this site, as plain text ready for AI tools and copy-paste.",
    copy: "Copy",
    copied: "Copied!",
    download: "Download .md",
    education: "Education",
    languages: "Languages",
    languageLevels: "Polish (native), English (C1)",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "This page",
    emphasis: "doesn't exist.",
    text: "The address may have a typo, or the page has been moved.",
    home: "Back to the home page",
    projects: "See my projects",
  },
  footer: {
    viewAsMarkdown: "View as Markdown",
    backToTop: "Back to top",
    credit: "Made with care in Bielsko-Biała",
  },
};

export type Dictionary = typeof en;
