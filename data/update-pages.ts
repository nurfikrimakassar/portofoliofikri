// Content for the inner pages of the redesign (/update/work, /update/blog, /update/contact, /update/products).
// Draft for the Figma review: copy marked DRAFT still needs the owner's real wording.

export type Project = {
  slug: string;
  index: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  status?: string;
  kind: "web" | "design";
  live?: { label: string; href: string };
  repo?: { label: string; href: string };
  facts: { k: string; v: string }[];
  stack?: string[];
  impact?: { value: string; label: string }[];
  sections: { id: string; title: string; paras: string[]; note?: string; quote?: string; gallery?: number[] }[];
  next: string;
};

export const projects: Project[] = [
  {
    slug: "diskominfo-intern-website",
    index: "W01",
    category: "Full-stack",
    year: "2025",
    kind: "web",
    title: "Diskominfo Intern Website",
    summary:
      "An integrated registration portal that digitizes and streamlines the internship intake process at Diskominfo Makassar.",
    live: { label: "Live demo", href: "#" },
    repo: { label: "GitHub", href: "https://github.com/AndiRoihan/diskominfo-magang" },
    facts: [
      { k: "Type", v: "Internship assignment" },
      { k: "Team", v: "Group · 2 interns" },
      { k: "Role", v: "Full-stack dev · PM · Web designer" },
      { k: "Timeline", v: "Aug — Dec 2025" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma ORM"],
    sections: [
      {
        id: "challenge",
        title: "Overview & the challenge",
        paras: [
          "Diskominfo Makassar receives a consistently high volume of internship applications, which called for a more centralized intake process.",
          "The goal was a dedicated web portal that replaces fragmented manual registration and gives both applicants and internal administrators a seamless, professional experience.",
        ],
      },
      {
        id: "approach",
        title: "My role & technical approach",
        paras: [
          "In a two-person team I was the project manager, web designer and full-stack developer. I led planning and scope, designed the whole UI/UX, and built the portal end to end.",
          "I architected the registration workflows from scratch: logical UX patterns, strict form validation, unique-code authentication and a reliable PostgreSQL integration.",
        ],
        gallery: [2],
      },
      {
        id: "impact",
        title: "Impact",
        paras: [
          "DRAFT: what changed once the portal was in use, for example how applications are now received and reviewed in one place.",
        ],
        note: "The source code and repository were handed over to the Diskominfo Makassar engineering team, who now lead the next phases, deployment and maintenance.",
      },
      {
        id: "learned",
        title: "What I learned",
        paras: ["DRAFT: one or two lessons from leading scope, design and engineering in a two-person team."],
      },
    ],
    next: "news-data-collection-kkn",
  },
  {
    slug: "news-data-collection-kkn",
    index: "W02",
    category: "Automation",
    year: "2026",
    kind: "web",
    title: "News Data Collection, KKN 116 Unhas",
    summary:
      "An AI-assisted workflow using Telegram and Google Forms to aggregate, process and recap thousands of published media reports in real time.",
    facts: [
      { k: "Type", v: "KKN group program" },
      { k: "Team", v: "Group" },
      { k: "Role", v: "Automation builder" },
      { k: "Timeline", v: "2026" },
    ],
    stack: ["Telegram Bot", "Google Forms", "Apps Script", "AI"],
    sections: [],
    next: "studybuddy-pomodoro-timer",
  },
  {
    slug: "studybuddy-pomodoro-timer",
    index: "W03",
    category: "Chrome Extension",
    year: "2026",
    status: "In development",
    kind: "web",
    title: "StudyBuddy Pomodoro Timer",
    summary: "A Pomodoro-based Chrome extension that helps students and professionals manage focus intervals and daily productivity.",
    facts: [],
    sections: [],
    next: "pixelbooth-website",
  },
  {
    slug: "pixelbooth-website",
    index: "W04",
    category: "Website",
    year: "2026",
    status: "In development",
    kind: "web",
    title: "Pixelbooth Website",
    summary: "A photobooth service website with an interactive calendar that streamlines customer reservations.",
    facts: [],
    sections: [],
    next: "happy-kamper",
  },
  {
    slug: "happy-kamper",
    index: "W05",
    category: "Product & QA",
    year: "2026",
    kind: "web",
    title: "Happy Kamper Product Management & QA",
    summary: "QA, partner CRM reporting pipelines and growth strategy for a children's activity B2B SaaS and marketplace.",
    facts: [],
    sections: [],
    next: "diskominfo-intern-website",
  },
  {
    slug: "revalue-academy",
    index: "D01",
    category: "Social Media",
    year: "2025 — 2026",
    kind: "design",
    title: "Revalue Academy",
    summary:
      "An AI-assisted visual design system and content workflow that sped up real-time financial news, growing Revalue Academy's audience from 8K to 80K followers.",
    live: { label: "View on Instagram", href: "#" },
    facts: [
      { k: "Category", v: "Social media & visual strategy" },
      { k: "Role", v: "Graphic designer" },
      { k: "Type", v: "Part time · Remote" },
      { k: "Tools", v: "Generative AI, Figma" },
    ],
    impact: [
      { value: "8K → 80K", label: "Followers on the main account" },
      { value: "+900%", label: "Audience growth" },
      { value: "< 1 hr", label: "Production time per post" },
    ],
    sections: [
      {
        id: "challenge",
        title: "Background & challenge",
        paras: [
          "Financial markets and economic news move in seconds. Revalue Academy needed to deliver real-time analysis and breaking news without compromising graphic quality, and traditional design workflows were too slow for the pace of the market.",
        ],
        gallery: [1],
      },
      {
        id: "workflow",
        title: "AI-driven design workflow",
        paras: [
          "Through intensive R&D we brought generative AI directly into the design process. To avoid low-quality “AI slop”, we built a framework that combines prompt engineering, visual semiotics and strict brand guidelines, with curated assets to keep a bespoke look.",
        ],
        quote: "Speed only mattered if every post still looked like Revalue.",
        gallery: [3, 2],
      },
      {
        id: "impact",
        title: "Impact & scaling",
        paras: [
          "The system cut production to under an hour per post, so live news could be covered immediately. That speed and visual authority drove the main account from 8,000 to 80,000 followers.",
        ],
      },
    ],
    next: "machinetalks",
  },
  {
    slug: "machinetalks",
    index: "D02",
    category: "Social Media",
    year: "DRAFT",
    kind: "design",
    title: "Machinetalks.id",
    summary: "DRAFT: one sentence on what you designed for machinetalks.id and what it achieved.",
    facts: [
      { k: "Category", v: "Social media & visual content" },
      { k: "Role", v: "DRAFT: your role" },
      { k: "Type", v: "DRAFT: project type" },
      { k: "Tools", v: "DRAFT: tools used" },
    ],
    sections: [
      {
        id: "brief",
        title: "The brief",
        paras: ["DRAFT: who the client or audience was, what they needed and the constraints you worked with."],
        gallery: [1],
      },
      {
        id: "approach",
        title: "Design approach",
        paras: ["DRAFT: the visual direction, the system behind it (grid, type, colour) and how the pieces were produced."],
        gallery: [2, 2],
      },
      {
        id: "result",
        title: "Result",
        paras: ["DRAFT: what shipped and any numbers or feedback that show it worked."],
      },
    ],
    next: "kkn-unhas-116",
  },
  {
    slug: "kkn-unhas-116",
    index: "D03",
    category: "Social Media",
    year: "DRAFT",
    kind: "design",
    title: "KKN Unhas Batch 116",
    summary: "DRAFT: one sentence on what you designed for KKN Unhas Batch 116 and what it achieved.",
    facts: [
      { k: "Category", v: "Social media & campaign visuals" },
      { k: "Role", v: "DRAFT: your role" },
      { k: "Type", v: "DRAFT: project type" },
      { k: "Tools", v: "DRAFT: tools used" },
    ],
    sections: [
      {
        id: "brief",
        title: "The brief",
        paras: ["DRAFT: who the client or audience was, what they needed and the constraints you worked with."],
        gallery: [1],
      },
      {
        id: "approach",
        title: "Design approach",
        paras: ["DRAFT: the visual direction, the system behind it (grid, type, colour) and how the pieces were produced."],
        gallery: [2, 2],
      },
      {
        id: "result",
        title: "Result",
        paras: ["DRAFT: what shipped and any numbers or feedback that show it worked."],
      },
    ],
    next: "profil-kota-makassar",
  },
  {
    slug: "profil-kota-makassar",
    index: "D04",
    category: "Book Layout",
    year: "DRAFT",
    kind: "design",
    title: "Profil Kota Makassar 2026",
    summary: "DRAFT: one sentence on what you designed for the Profil Kota Makassar 2026 book and what it achieved.",
    facts: [
      { k: "Category", v: "Book layout & editorial design" },
      { k: "Role", v: "DRAFT: your role" },
      { k: "Type", v: "DRAFT: project type" },
      { k: "Tools", v: "DRAFT: tools used" },
    ],
    sections: [
      {
        id: "brief",
        title: "The brief",
        paras: ["DRAFT: who the client or audience was, what they needed and the constraints you worked with."],
        gallery: [1],
      },
      {
        id: "approach",
        title: "Design approach",
        paras: ["DRAFT: the visual direction, the system behind it (grid, type, colour) and how the pieces were produced."],
        gallery: [2, 2],
      },
      {
        id: "result",
        title: "Result",
        paras: ["DRAFT: what shipped and any numbers or feedback that show it worked."],
      },
    ],
    next: "dribbble-shots",
  },
  {
    slug: "dribbble-shots",
    index: "D05",
    category: "Design Showcase",
    year: "DRAFT",
    kind: "design",
    title: "Dribbble Shots",
    summary: "DRAFT: one sentence on what you designed for my Dribbble shots and what it achieved.",
    facts: [
      { k: "Category", v: "UI/UX & visual explorations" },
      { k: "Role", v: "DRAFT: your role" },
      { k: "Type", v: "DRAFT: project type" },
      { k: "Tools", v: "DRAFT: tools used" },
    ],
    sections: [
      {
        id: "brief",
        title: "The brief",
        paras: ["DRAFT: who the client or audience was, what they needed and the constraints you worked with."],
        gallery: [1],
      },
      {
        id: "approach",
        title: "Design approach",
        paras: ["DRAFT: the visual direction, the system behind it (grid, type, colour) and how the pieces were produced."],
        gallery: [2, 2],
      },
      {
        id: "result",
        title: "Result",
        paras: ["DRAFT: what shipped and any numbers or feedback that show it worked."],
      },
    ],
    next: "identitas-unhas",
  },
  {
    slug: "identitas-unhas",
    index: "D06",
    category: "Social Media",
    year: "DRAFT",
    kind: "design",
    title: "Identitas Unhas",
    summary: "DRAFT: one sentence on what you designed for Identitas Unhas and what it achieved.",
    facts: [
      { k: "Category", v: "Social media & visual identity" },
      { k: "Role", v: "DRAFT: your role" },
      { k: "Type", v: "DRAFT: project type" },
      { k: "Tools", v: "DRAFT: tools used" },
    ],
    sections: [
      {
        id: "brief",
        title: "The brief",
        paras: ["DRAFT: who the client or audience was, what they needed and the constraints you worked with."],
        gallery: [1],
      },
      {
        id: "approach",
        title: "Design approach",
        paras: ["DRAFT: the visual direction, the system behind it (grid, type, colour) and how the pieces were produced."],
        gallery: [2, 2],
      },
      {
        id: "result",
        title: "Result",
        paras: ["DRAFT: what shipped and any numbers or feedback that show it worked."],
      },
    ],
    next: "diskominfo-intern-website",
  },
];

export const designTiles = [
  { slug: "revalue-academy", title: "Revalue Academy", category: "Social media" },
  { slug: "machinetalks", title: "Machinetalks.id", category: "Social media" },
  { slug: "kkn-unhas-116", title: "KKN Unhas Batch 116", category: "Social media" },
  { slug: "profil-kota-makassar", title: "Profil Kota Makassar 2026", category: "Book layout" },
  { slug: "dribbble-shots", title: "Dribbble Shots", category: "Design showcase" },
  { slug: "identitas-unhas", title: "Identitas Unhas", category: "Social media" },
];

export type Post = {
  slug: string;
  date: string;
  read: string;
  category: string;
  title: string;
  excerpt: string;
  featured?: boolean;
};

export const posts: Post[] = [
  {
    slug: "campus-journalist-to-product",
    date: "2026.09",
    read: "6 min",
    category: "Career",
    featured: true,
    title: "From campus journalist to product & growth in startups",
    excerpt:
      "Stepping out of my comfort zone in college: exploring cross-disciplinary roles before finding my anchor in product management.",
  },
  {
    slug: "kkn-news-recap-system",
    date: "2026.08",
    read: "5 min",
    category: "Automation",
    title: "Building an automated news recap system during KKN",
    excerpt: "How a Telegram bot and Google Forms turned scattered field reports into daily news recaps for the KKN office.",
  },
];

export const article = {
  slug: "campus-journalist-to-product",
  lead: "Stepping out of my comfort zone in college: exploring cross-disciplinary roles before finding my anchor in product management.",
  blocks: [
    {
      t: "p",
      text: "During my Informatics studies at Hasanuddin University I held on to a simple principle: as long as we are students, we can be whatever we want to be. That mindset gave me the freedom to explore roles from campus journalist and graphic designer to UI/UX designer and web developer.",
    },
    { t: "h", text: "Diverse roles, diverse perspectives" },
    {
      t: "p",
      text: "I didn't take on these roles just to collect technical skills, but to absorb viewpoints from people outside the tech industry. Working across fields taught me how human dynamics and communication work in the real world.",
    },
    { t: "q", text: "Managing human dynamics and leading with genuine empathy are skills artificial intelligence simply cannot replicate." },
    { t: "h", text: "Anchoring in product management" },
    {
      t: "p",
      text: "With the rapid progress of AI, pure technical execution is no longer the main differentiator. The real challenge is engineering creative product value and bringing it to market. That is where a product & growth role becomes essential.",
    },
    { t: "img", text: "Photo from the newsroom" },
    { t: "h", text: "Toward long-term ambitions" },
    {
      t: "p",
      text: "These explorations are stepping stones toward my long-term goal: becoming an entrepreneur who builds a sustainable business and creates meaningful work for others. By continuing to learn and adapt, I am shaping myself into a human-centric leader.",
    },
  ] as { t: "p" | "h" | "q" | "img"; text: string }[],
};

export const contact = {
  methods: [
    { k: "Email", v: "nurfikrimustapa@gmail.com", note: "Best for project briefs and proposals", href: "mailto:nurfikrimustapa@gmail.com", action: "Send an email" },
    { k: "WhatsApp", v: "+62 895 4155 12288", note: "Quick questions and scheduling a call", href: "https://wa.me/62895415512288", action: "Start a chat" },
    { k: "LinkedIn", v: "in/nurfikrimustapa", note: "Roles, collaborations and references", href: "https://www.linkedin.com/in/nurfikrimustapa/", action: "Connect" },
  ],
  socials: [
    { k: "GitHub", v: "@nurfikrimakassar", href: "https://github.com/nurfikrimakassar" },
    { k: "Instagram", v: "@fkkryyy", href: "https://www.instagram.com/fkkryyy/" },
    { k: "Dribbble", v: "Coming soon", href: "#" },
  ],
  services: [
    { idx: "01", title: "Web development", body: "Landing pages, portals and full-stack web apps." },
    { idx: "02", title: "Automation", body: "Telegram bots, Apps Script, Zapier and Make workflows." },
    { idx: "03", title: "Graphic design", body: "Social media systems, layouts and visual identities." },
  ],
  brief: [
    { idx: "01", title: "What you're building", body: "A few lines on the product, the people it serves and the problem it solves." },
    { idx: "02", title: "Timeline", body: "When you'd like to start, and any launch date we should plan around." },
    { idx: "03", title: "Scope & budget", body: "What is in scope, links to references, and a rough budget range." },
  ],
};
