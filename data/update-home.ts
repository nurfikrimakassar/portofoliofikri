// Static content for the redesigned homepage at /update.
// Mirrors the `D` object in the handoff preview (preview/index.html).
// A Copy can differ per breakpoint: desktop ≥1200, tablet 768–1199, mobile <768.
// Omitted tablet/mobile values fall back to desktop.

import { designTiles, posts, projects } from "./update-pages";

const coverOf = (slug: string) => projects.find((p) => p.slug === slug)?.cover;

export type Copy = string | { desktop: string; tablet?: string; mobile?: string };
export type LinkItem = { label: string; href: string };

const PROFILE = {
  email: "nurfikrimustapa@gmail.com",
  whatsapp: "62895415512288",
  linkedin: "https://www.linkedin.com/in/nurfikrimustapa/",
  github: "https://github.com/nurfikrimakassar",
  instagram: "https://www.instagram.com/fkkryyy/",
};

export const updateHome = {
  nav: {
    links: [
      { label: "Home", href: "/update" },
      { label: "Work", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ] satisfies LinkItem[],
    cta: { label: { desktop: "Let's talk →", tablet: "Let's talk ↗" } as Copy, href: "/contact" },
  },

  hero: {
    status: {
      desktop: "Open for projects · Makassar, ID · GMT+8",
      tablet: "Open for projects · Makassar · GMT+8",
      mobile: "Open for projects · Makassar",
    } as Copy,
    titleParts: ["I build ", { accent: "tech" }, " ", { accent: "products & design" }, " everything"] as (string | { accent: string })[],
    intro:
      "Hi, I'm Nurfikri, an Informatics Engineering student at Hasanuddin University. I combine web development, automation and graphic design to solve problems with structured systems.",
    primary: { label: "View work ↗", href: "#work" },
    secondary: { label: "Get in touch", href: "/contact" },
  },

  stats: [
    { value: "8", label: "Professional roles" },
    { value: "10+", label: "Completed projects" },
    { value: "∞", label: "Active automations", accent: true },
    { value: "1", label: "Digital product" },
  ],

  stack: ["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "Figma", "Notion", "Apps Script", "Zapier", "Make", "Adobe Suite", "Git"],

  services: {
    label: "What I do",
    heading: {
      desktop: "One person, three disciplines, one way of thinking: structured systems that solve real problems.",
      tablet: "One person, three disciplines, one way of thinking.",
      mobile: "One person, three disciplines, one way of thinking.",
    } as Copy,
    items: [
      {
        index: "01 / WEB",
        art: "web" as const,
        title: "Web development",
        body: {
          desktop: "Full-stack websites and portals built with Next.js, React and Node.js, from registration systems to landing pages.",
          tablet: "Full-stack sites and portals with Next.js, React and Node.js.",
          mobile: "Full-stack websites and portals built with Next.js, React and Node.js.",
        } as Copy,
        tags: ["Next.js", "React", "Node.js"],
      },
      {
        index: "02 / AUTOMATION",
        art: "automation" as const,
        title: "Automation",
        body: {
          desktop: "Workflows that remove repetitive work: Telegram bots, Apps Script, Zapier and Make, connected to the tools teams already use.",
          tablet: "Telegram bots, Apps Script, Zapier and Make for real teams.",
          mobile: "Telegram bots, Apps Script, Zapier and Make, connected to tools teams already use.",
        } as Copy,
        tags: ["Apps Script", "Zapier", "Telegram"],
      },
      {
        index: "03 / DESIGN",
        art: "design" as const,
        title: "Design & identity",
        body: {
          desktop: "Social media systems, book layouts and visual identities, plus UI/UX design for digital products.",
          tablet: "Social media systems, book layouts, identities and UI/UX.",
          mobile: "Social media systems, book layouts, visual identities and UI/UX.",
        } as Copy,
        tags: ["Figma", "Adobe Suite", "UI/UX"],
      },
    ],
  },

  experience: {
    label: "Experience",
    heading: "Eight roles, one common thread.",
    intro: "Developer, product, design, teaching and journalism. Different hats, same habit of turning messy problems into structured systems.",
    roles: [
      { period: "Apr 2026 — Now", role: "Product & Growth", org: "Happy Kamper", type: "Part time", current: true },
      { period: "Feb 2025 — Now", role: "Content Designer", org: "Anak Teknik Indo", type: "Freelance", current: true },
      { period: "Mar 2024 — Now", role: "Mathematics Tutor", org: "Amsterdam Institute", type: "Freelance", current: true },
      { period: "Aug 2025 — Mar 2026", role: "Web Developer", org: "Diskominfo Makassar", type: "Intern" },
      { period: "Aug 2025 — Mar 2026", role: "Graphic Designer", org: "Revalue Academy", type: "Part time" },
      { period: "Feb — Jun 2025", role: "UI/UX Designer", org: "Hesalab", type: "Intern" },
      { period: "Jun 2023 — Dec 2025", role: "Journalist", org: "PK Identitas Unhas", type: "Full time" },
      { period: "Jul 2022 — Sep 2025", role: "Graphic Designer", org: "Digisaurus.id", type: "Freelance" },
    ] as { period: string; role: string; org: string; type: string; current?: boolean }[],
  },

  work: {
    label: "Selected work",
    heading: {
      desktop: "Web, automation and tools I have shipped recently.",
      tablet: "Web, automation and tools I have shipped.",
      mobile: "Web, automation and tools I have shipped.",
    } as Copy,
    more: { label: "All projects ↗" as Copy, href: "/work" },
    projects: [
      {
        index: "W01",
        category: "Full-stack",
        year: "2025",
        title: "Diskominfo Intern Website" as Copy,
        body: {
          desktop: "A full-stack registration portal that digitizes internship intake at Diskominfo Makassar.",
          mobile: "A full-stack registration portal that digitizes internship intake.",
        } as Copy,
        href: "/work", // TODO: link to the case study page once it exists
        img: coverOf("diskominfo-intern-website"),
      },
      {
        index: "W02",
        category: "Automation",
        year: "2026",
        title: { desktop: "News Data Collection, KKN 116 Unhas", mobile: "News Data Collection, KKN 116" } as Copy,
        body: {
          desktop: "An AI-assisted workflow using Telegram and Google Forms to collect, process and summarize media reports in real time.",
          tablet: "An AI-assisted workflow using Telegram and Google Forms to recap media reports in real time.",
          mobile: "Telegram + Google Forms workflow that recaps media reports.",
        } as Copy,
        img: coverOf("news-data-collection-kkn"),
        href: "/work", // TODO
      },
      {
        index: "W03",
        category: "Chrome Extension",
        year: "2026",
        title: "StudyBuddy Pomodoro Timer" as Copy,
        body: {
          desktop: "A Pomodoro focus timer for students and professionals. Currently in active development.",
          tablet: "A Pomodoro focus timer for students and professionals, in active development.",
          mobile: "A Pomodoro focus timer, in active development.",
        } as Copy,
        img: coverOf("studybuddy-pomodoro-timer"),
        href: "/work", // TODO
      },
    ],
  },

  inFrame: {
    label: "In frame",
    heading: "Moments behind the work.",
    // Photo slot widths per row (Figma). Mobile shows a third row. Real photos TBD.
    rows: {
      desktop: [[396, 408, 409, 397], [263, 409, 409, 409], [396, 408, 409, 397]],
      tablet: [[250, 270, 220, 270], [270, 220, 270, 250], [250, 270, 220, 270]],
      mobile: [[180, 190, 160, 190], [160, 160, 190, 170], [190, 200, 160, 180]],
    },
  },

  design: {
    label: "Design & identity",
    heading: "Visual work for brands, campuses and cities.",
    more: { label: { desktop: "All design work ↗", tablet: "All design ↗" } as Copy, href: "/work" },
    tiles: [
      { title: "Revalue Academy" as Copy, category: "Social Media" as Copy },
      { title: "Machinetalks.id" as Copy, category: "Social Media" as Copy },
      { title: { desktop: "KKN Unhas Batch 116", mobile: "KKN Unhas 116" } as Copy, category: "Social Media" as Copy },
      { title: { desktop: "Profil Kota Makassar 2026", mobile: "Profil Kota Makassar" } as Copy, category: "Book Layout" as Copy },
      { title: "Dribbble Shots" as Copy, category: { desktop: "Design Showcase", tablet: "Showcase" } as Copy },
      { title: "Identitas Unhas" as Copy, category: "Social Media" as Copy },
    ].map((t, i) => ({ ...t, img: designTiles[i]?.img, href: "/work" /* TODO: link each tile to its /graphic/[id] page */ })),
  },

  product: {
    label: "Digital products",
    heading: "Tools I build and sell.",
    more: { label: "All products ↗" as Copy, href: "/products" },
    status: "Coming soon",
    eyebrow: "P01 · Digital product",
    title: "Automated Financial Recording",
    body: {
      desktop: "Log every transaction from a Telegram chat and watch it land in a structured spreadsheet in real time. No more manual bookkeeping.",
      tablet: "Log every transaction from a Telegram chat and watch it land in a structured spreadsheet in real time.",
      mobile: "Log every transaction from a Telegram chat into a structured spreadsheet in real time.",
    } as Copy,
    tags: ["Telegram Bot", "Spreadsheet", "Automation"],
    price: "IDR — TBA",
    action: { label: { desktop: "Get notified ↗", mobile: "Notify me ↗" } as Copy, href: "/products" },
  },

  posts: {
    label: "Latest writing",
    heading: "Notes on automation, design and career.",
    more: { label: "All posts ↗" as Copy, href: "/blog" },
    items: [
      {
        meta: { desktop: "2026.09 · 6 min read · Featured", tablet: "2026.09 · 6 min · Featured", mobile: "2026.09 · 6 min · Featured" } as Copy,
        title: { desktop: "From campus journalist to product & growth in startups", mobile: "From campus journalist to product & growth" } as Copy,
        body: {
          desktop: "Leaving my comfort zone, trying cross-disciplinary roles, and how I ended up in product management.",
          tablet: "Leaving my comfort zone and how I ended up in product management.",
          mobile: "Leaving my comfort zone and how I ended up in product.",
        } as Copy,
        img: posts.find((x) => x.featured)?.cover,
        href: "/blog", // TODO: link to the article
      },
      {
        meta: { desktop: "2026.08 · 5 min read", tablet: "2026.08 · 5 min", mobile: "2026.08 · 5 min" } as Copy,
        title: "Building an automated news recap system during KKN" as Copy,
        body: {
          desktop: "How a Telegram bot and Google Forms turned scattered field reports into daily news recaps.",
          tablet: "How a Telegram bot and Google Forms turned field reports into daily recaps.",
          mobile: "How a Telegram bot turned field reports into daily recaps.",
        } as Copy,
        href: "/blog", // TODO
      },
      {
        // TODO: replace with the third article. Desktop carousel only; tablet and mobile skip `upcoming` items.
        upcoming: true,
        meta: "Coming soon" as Copy,
        title: "More notes are on the way" as Copy,
        body: "The next article on automation, design and career will land here." as Copy,
        href: "/blog",
      },
    ] as { meta: Copy; title: Copy; body: Copy; href: string; img?: string; upcoming?: boolean }[],
  },

  cta: {
    eyebrow: "let's work together",
    line1: "Have a project in mind?",
    line2: "Let’s build it.",
    action: { label: "Start a project ↗", href: "/contact" },
  },

  footer: {
    blurb: "Building tech products, automation systems and visual identities from Makassar, Indonesia.",
    action: { label: "Start a project →", href: "/contact" },
    columns: [
      {
        title: "Navigate",
        links: [
          { label: "Home", href: "/update" },
          { label: "Work", href: "/work" },
          { label: "Blog", href: "/blog" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Elsewhere",
        links: [
          { label: "LinkedIn", href: PROFILE.linkedin },
          { label: "GitHub", href: PROFILE.github },
          { label: "Dribbble", href: "#" }, // TODO: Dribbble profile URL
          { label: "Instagram", href: PROFILE.instagram },
        ],
      },
      {
        title: "Say hi",
        links: [
          { label: "Email", href: `mailto:${PROFILE.email}` },
          { label: "Telegram", href: "#" }, // TODO: Telegram username URL
          { label: "WhatsApp", href: `https://wa.me/${PROFILE.whatsapp}` },
        ],
      },
    ] satisfies { title: string; links: LinkItem[] }[],
    copyright: "© 2024–2026 Fikri · Makassar, ID",
  },
};
