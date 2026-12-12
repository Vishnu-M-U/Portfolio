/**
 * All portfolio content lives here.
 * Edit this file to update the site — no component changes needed.
 */

export type NavItem = { label: string; href: `#${string}` }

export type Role = {
  title: string
  company: string
  period: string
  summary: string
  highlights?: string[]
  tags?: string[]
}

export type SkillGroup = {
  title: string
  icon: "code" | "palette" | "database" | "shield" | "flask" | "wrench"
  items: string[]
}

export type ProjectStatus = "Live" | "Enterprise" | "In development" | "Side project" | "Archived"

export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  status: ProjectStatus
  href?: string
  /** Hue (0–360) used to tint the preview */
  hue: number
  preview: "dashboard" | "form" | "cards" | "chat"
}

export type LearningItem = { title: string; source: string }

export const site = {
  name: "Vishnu M U",
  shortName: "VISHNU",
  logoSuffix: ".MU",
  initial: "V",
  role: "Frontend Engineer",
  company: "Tarento Technologies",
  location: "Bengaluru, India",
  /**
   * Public origin of the deployed site (no trailing slash, no base path).
   * Used for the canonical URL, social preview cards, sitemap and robots.txt.
   * Override at build time with NEXT_PUBLIC_SITE_URL.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishnu-m-u.github.io").replace(/\/+$/, ""),
  description:
    "Frontend Engineer in Bengaluru building enterprise web apps and multi-tenant SaaS platforms with React, Next.js and TypeScript.",
  email: "vishnumu29@gmail.com",
  /** Shows the "Available for opportunities" badges when true */
  available: true,
  yearsOfExperience: "3",
  resumeUrl: "/Vishnu-M-U-Resume.pdf",

  socials: [
    { label: "GitHub", href: "https://github.com/Vishnu-M-U" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/Vishnu-M-U" },
  ],

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    titleLines: ["I build", "interfaces", "that scale."] as const,
    /** Index of the title line rendered with the gradient */
    highlightLine: 1,
    lede: "building enterprise web applications and multi-tenant SaaS platforms with React.js, Next.js and TypeScript.",
    stats: [
      { value: "3 years", label: "building enterprise web apps" },
      { value: "Multi-tenant SaaS", label: "my playground" },
    ],
    floatingChips: ["⚛ React", "▲ Next.js", "{ } TypeScript"],
    codeFile: "vishnu.tsx",
    codeStack: ["React.js", "Next.js", "TypeScript", "TanStack Query", "Tailwind CSS", "Jest"],
    codeLoves: "maintainable, reliable UIs",
    caption: "Reusable components. Reliable interfaces.",
  },

  about: {
    heading: ["Detail-driven.", "Engineering-led."] as const,
    lead: {
      before: "I care about the space between ",
      highlight: "clean architecture",
      after:
        " and a great user experience — reusable components, predictable data flows and interfaces people can rely on.",
    },
    paragraphs: [
      "I'm a Frontend Engineer at Tarento Technologies in Bengaluru with 3 years of experience building enterprise web applications and multi-tenant SaaS platforms using React.js, Next.js and TypeScript.",
      "My day-to-day spans reusable component architecture, REST API integration, JWT authentication, role-based access control and frontend performance work. I lean on TanStack React Query for server state and on Jest and React Testing Library to keep interfaces maintainable and reliable.",
    ],
  },

  experience: {
    heading: ["Experience &", "impact."] as const,
    sub: "Turning complex business workflows into dependable, maintainable interfaces.",
    roles: [
      {
        title: "Software Engineer",
        company: "Tarento Technologies Pvt. Ltd.",
        period: "Oct 2023 — Present",
        summary:
          "Develop features for enterprise web applications and multi-tenant SaaS platforms using React.js, Next.js and TypeScript, working in Agile sprints with backend engineers, QA and product stakeholders.",
        highlights: [
          "Built reusable React components and custom hooks for consistency and maintainability across modules.",
          "Integrated REST APIs with Axios and Fetch, including JWT authentication, request interceptors and automatic token refresh.",
          "Developed multi-tenant admin workflows with role-based access control for services, pricing tiers and tenants.",
          "Managed server state with TanStack React Query and built complex forms with Formik, Yup and Zod.",
          "Contributed real-time features with Socket.IO and analytics dashboards with Recharts.",
          "Improved performance with lazy loading, memoization and query caching; wrote tests with Jest and React Testing Library.",
        ],
        tags: ["React.js", "Next.js", "TypeScript", "TanStack Query", "Socket.IO", "Jest"],
      },
      {
        title: "B.Tech",
        company: "RIT (Government Engineering College), Kottayam",
        period: "2019 — 2023",
        summary: "Bachelor of Technology — where I built my foundations in programming and software engineering.",
      },
    ] satisfies Role[],
  },

  skills: {
    heading: ["Tools I use to", "make it happen."] as const,
    sub: "A practical mix of frontend foundations, modern frameworks, data handling and testing.",
    groups: [
      {
        title: "Languages & frontend",
        icon: "code",
        items: [
          "JavaScript (ES6+)",
          "TypeScript",
          "HTML5",
          "CSS3",
          "React.js",
          "Next.js",
          "App Router",
          "React Server Components",
          "React Hooks",
        ],
      },
      {
        title: "UI & styling",
        icon: "palette",
        items: ["Tailwind CSS", "Material UI", "Chakra UI", "Responsive UI design", "Reusable components"],
      },
      {
        title: "State management",
        icon: "database",
        items: ["TanStack React Query", "Redux", "Recoil", "Context API"],
      },
      {
        title: "APIs, security & real-time",
        icon: "shield",
        items: ["REST APIs", "Axios", "Fetch API", "JWT authentication", "RBAC", "Socket.IO", "Recharts"],
      },
      {
        title: "Forms & testing",
        icon: "flask",
        items: ["Formik", "Yup", "Zod", "Jest", "React Testing Library"],
      },
      {
        title: "Tools & ways of working",
        icon: "wrench",
        items: ["Git", "GitHub", "Vite", "Webpack", "npm", "Azure DevOps", "Jira", "Postman", "VS Code", "Agile / Scrum"],
      },
    ] satisfies SkillGroup[],
  },

  projects: {
    heading: ["Some things I've", "been building."] as const,
    sub: "Enterprise platforms I've helped ship, plus the site you're looking at.",
    items: [
      {
        title: "AI4I Core",
        category: "Multi-tenant AI services platform · Next.js",
        description:
          "Administration modules for service management, pricing tiers, tenants, budgets and API key provisioning — with JWT auth, RBAC, Zod-validated APIs, real-time AI inference via Socket.IO and Recharts dashboards for usage, requests and spend.",
        tags: ["Next.js", "React", "TypeScript", "Chakra UI", "TanStack Query", "Zod", "Socket.IO", "Recharts"],
        status: "Enterprise",
        hue: 160,
        preview: "dashboard",
      },
      {
        title: "CROPS",
        category: "CellMark recycling order processing · React",
        description:
          "Frontend modules for an enterprise recycling order-management platform — complex order forms with dynamic validation and business rules, reusable responsive components, and Spring Boot API integration.",
        tags: ["React.js", "TypeScript", "Formik", "Yup", "Material UI", "Tailwind CSS", "Recoil", "Jest"],
        status: "Enterprise",
        hue: 220,
        preview: "form",
      },
      {
        title: "Personal portfolio",
        category: "Personal brand · Next.js",
        description:
          "This site — a statically exported Next.js App Router project with a typed content file, light/dark theming and shadcn/ui components.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        status: "In development",
        hue: 275,
        preview: "cards",
      },
    ] satisfies Project[],
  },

  learning: {
    heading: ["Curiosity keeps", "the code fresh."] as const,
    sub: "Continuously growing across React, Next.js, Node.js, frontend system design and Generative AI.",
    items: [
      { title: "React – The Complete Guide 2025 (incl. Next.js & Redux)", source: "Udemy" },
      { title: "Namaste React", source: "NamasteDev" },
      { title: "Namaste Node.js", source: "NamasteDev" },
      { title: "Namaste Frontend System Design", source: "NamasteDev" },
      { title: "Google AI Essentials", source: "Coursera" },
    ] satisfies LearningItem[],
  },

  contact: {
    heading: ["Have a good", "project in mind?"] as const,
    sub: "I'm open to Frontend Engineer roles and interesting product teams. Let's build something meaningful.",
  },

  footerNote: "Designed & built with care.",
}
