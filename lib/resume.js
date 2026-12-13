// All the content shown on the homepage lives in this file: edit here, not in app/page.js.
export const contactLinks = [
  { label: "GitHub", href: "https://github.com/wenghaishi" },
  { label: "Email", href: "mailto:wenghaishi1@gmail.com" },
];

export const experience = [
  {
    company: "OrcaSlicer",
    role: "Software engineer (OrcaCloud lead)",
    period: "Mar 2026 – Current",
    points: [
      "Led the design and development of OrcaCloud, a marketplace for 3D printer configurations, plugins, and a protocol for remote printer control.",
      "Built full-stack features using React, Vite, TypeScript, Express, Go, Cloudflare and Supabase.",
      "Implemented features such as notifications, comments, shared bundles, plugins and a mobile app.",
      "Designed the cloud backend to support 100k+ printers, relaying MQTT messages to users on the web UI and mobile app.",
      "Created a single-binary printer firmware in Go that connects to the cloud backend, allowing users to control and monitor their printers remotely.",
      "Managed a contractor and an intern, assigning tasks and conducting code reviews.",
    ],
  },
  {
    company: "Economic Development Board of Singapore",
    role: "Software engineer",
    period: "Dec 2023 – Mar 2026",
    points: [
      "Developed invest.edb.gov.sg and DocuChat, an internal AI-powered chat tool.",
      "Built modular, reusable UI components using TypeScript, React, Next.js, Chakra UI, Storyblok CMS, Redux, Zustand, TanStack Query, shadcn/ui, Tailwind CSS and SCSS.",
      "Designed and optimised RESTful APIs using Next.js, FastAPI and PostgreSQL to streamline data exchange across company projects.",
      "Ensured code quality with unit tests (Vitest) and E2E tests (CodeceptJS, Playwright).",
      "Improved site performance and SEO by implementing Lighthouse recommendations.",
      "Used SageMaker, Langfuse, LangChain and Claude Sonnet in the development of DocuChat.",
    ],
  },
  {
    company: "Picos technology",
    role: "Software engineering intern",
    period: "Jul 2023 – Dec 2023",
    points: [
      "Used the Java Spring framework in the development of a crypto exchange.",
      "Wrote integration tests for REST APIs using JUnit and Selenium.",
    ],
  },
];

export const featuredProjects = [
  {
    name: "OrcaCloud",
    role: "OrcaCloud lead",
    context: "OrcaSlicer",
    summary: "A marketplace for 3D printer configurations and plugins, with a protocol for remote printer control.",
    features: [
      "Notifications, comments, shared bundles, plugins and a mobile app.",
      "Cloud backend designed to support 100k+ printers, relaying MQTT messages to the web UI and mobile app.",
      "Single-binary Go printer firmware that lets users control and monitor their printers remotely.",
    ],
    stack: ["React", "Vite", "TypeScript", "Express", "Go", "Cloudflare", "Supabase"],
    links: [{ label: "Live", href: "https://cloud.orcaslicer.com/" }],
    // Add more screenshots to this list to make the gallery on the card step through them.
    images: [
      {
        src: "/projects/orcacloud-plugin-hub.webp",
        width: 2000,
        height: 1041,
        caption: "Plugin Hub",
        alt: "OrcaCloud Plugin Hub: a searchable grid of community plugins with likes, comments and subscriber counts",
      },
    ],
  },
  {
    name: "Nav",
    role: "Software engineer",
    context: "Economic Development Board of Singapore",
    summary: "An information hub for companies looking to expand in Singapore.",
    features: [
      "AI search and recommendation engine.",
      "Webform for companies to submit connection requests.",
      "Informational articles.",
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL"],
    links: [{ label: "Live", href: "https://invest.edb.gov.sg" }],
  },
  {
    name: "DocuChat",
    role: "Software engineer",
    context: "Economic Development Board of Singapore",
    tag: "Internal tool",
    summary: "An internal AI chat tool, similar to ChatGPT.",
    features: [
      "AI has access to an internal corpus of reports.",
      "Users can upload their own documents for the AI to process.",
      "Built with SageMaker, Langfuse, LangChain and Claude Sonnet.",
    ],
    stack: ["TypeScript", "Next.js", "Python", "PostgreSQL"],
    links: [],
  },
  {
    name: "JS-4-all",
    role: "Creator",
    context: "Personal project",
    summary: "A LeetCode clone with a focus on JavaScript.",
    features: [
      "LeetCode problems with an in-browser code editor and test cases.",
      "Flashcards to test users on important concepts.",
      "Short refresher lessons on JavaScript.",
    ],
    stack: ["Next.js", "MongoDB", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://js-4-all.vercel.app/" },
      { label: "Code", href: "https://github.com/wenghaishi/JS-4-All" },
    ],
    images: [
      {
        src: "/projects/js-4-all.jpg",
        width: 1440,
        height: 900,
        caption: "Landing page",
        alt: "JS-4-all landing page with links to algorithm questions, flashcards and lessons",
      },
    ],
  },
  {
    name: "Moonveil",
    role: "Creator",
    context: "Personal project",
    tag: "Work in progress",
    summary: "An online multiplayer werewolf game.",
    features: ["Real-time multiplayer over WebSockets.", "Go backend on the Gin framework with a Next.js frontend."],
    stack: ["Go (Gin)", "WebSockets", "Next.js"],
    links: [],
  },
];

export const moreProjects = [
  {
    name: "Dashboard App",
    description:
      "A dashboard to visualise data from different renewable energy projects. Notable features: Table dashboard with sorting, filter and hide-column features. Chart dashboard with multiple chart types and data aggregation.",
    links: ["https://dashboard-app-pi-ivory.vercel.app/en"],
  },
  {
    name: "Trello clone with ChatGPT integration",
    description:
      "A Trello clone to help users manage tasks. Notable features: Drag and drop tasks, ChatGPT integration to summarise tasks.",
    links: ["https://trello-clone-next-js-plum.vercel.app/"],
  },
  {
    name: "Catch NFT platform",
    note: "Co-founder, Marketing and Product Release Strategist · May 2021 – Apr 2022",
    description:
      "A startup building an NFT platform on the NEAR protocol. Developed business ideas and led a team of 7.",
    links: ["https://github.com/wenghaishi/catch-1160"],
  },
];

export const skills = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Go"] },
  {
    label: "Frameworks",
    items: [
      "React with Redux",
      "React Native",
      "Next.js",
      "Express",
      "Node.js",
      "FastAPI",
      "Vue",
      "Tailwind CSS",
      "Chakra UI",
      "shadcn/ui",
    ],
  },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "SQL", "Redis"] },
  {
    label: "Tools & platforms",
    items: ["Git", "SHIP/HATS", "Webpack", "AWS", "Docker", "Kubernetes", "Vercel", "Figma", "Jira", "Postman"],
  },
];

export const education = [
  {
    school: "Singapore Management University",
    degree: "Bachelor of Social Sciences, Major in Psychology and Marketing",
    period: "Aug 2018 – Nov 2022",
  },
];
