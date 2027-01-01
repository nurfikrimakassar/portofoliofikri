// Content for the inner pages of the redesign (/update/work, /update/blog, /update/contact, /update/products).
// Copy and images mirror the live site's case studies (nurfikri.com/work, /graphic, /blog).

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
  cover?: string;
  /** Gallery images, used in order by each section's `gallery` rows. */
  images?: string[];
  facts: { k: string; v: string }[];
  stack?: string[];
  impact?: { value: string; label: string }[];
  sections: { id: string; title: string; paras: string[]; note?: string; quote?: string; gallery?: number[] }[];
  next: string;
};

// Images are the originals uploaded through the live site's admin (Vercel Blob).
const BLOB = "https://5yw1bkgywssiobkc.public.blob.vercel-storage.com/";
const blob = (...files: string[]) => files.map((f) => BLOB + f);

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
    cover: blob("4237f5d7-29dd-45b1-a6c6-f7b38c98f129.jpg")[0],
    live: { label: "Live demo", href: "https://diskominfo-magang.vercel.app/" },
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
          "In a two-person team I was the project manager, web designer and full-stack developer. I led planning and scope, designed the whole UI/UX, and built the portal end to end with Next.js, React, TypeScript, Tailwind CSS, PostgreSQL and Prisma ORM.",
          "I architected the registration workflows from scratch: logical UX patterns, strict form validation, unique-code authentication and a reliable PostgreSQL integration.",
        ],
        note: "The source code and repository were handed over to the Diskominfo Makassar engineering team, who now lead the next phases, deployment and maintenance.",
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
    cover: blob("7d305da2-25f6-4d70-b270-3997a53efa40.jpg")[0],
    images: blob(
      "8a650d17-7ca0-4ac5-aa5e-6eafd5ebf030.jpg",
      "6e71c344-1a05-47bf-a674-c8af52962bb8.jpg",
      "4850b9ce-fd5a-436c-a918-640a1e6b2497.jpg",
      "9a690fc0-c9c8-4a4d-b597-873faa9ef001.jpg",
    ),
    live: { label: "Demo tutorial", href: "https://drive.google.com/file/d/1qt7rGs52D1AqNEKq5tYrFIwq5I8jyXc6/view?usp=drivesdk" },
    facts: [
      { k: "Type", v: "Internal automation system · Unhas" },
      { k: "Role", v: "AI automation developer" },
      { k: "Timeline", v: "Jul — Aug 2026" },
      { k: "Deliverable", v: "End-to-end media coverage recap pipeline" },
    ],
    stack: ["Telegram API", "Google Forms", "LLM", "Prompt engineering", "Cloudflare Workers"],
    impact: [
      { value: "5 → 1", label: "Manual recap steps, now one automated step" },
      { value: "Days → min", label: "Time to recap published coverage" },
    ],
    sections: [
      {
        id: "challenge",
        title: "Overview & the aggregation challenge",
        paras: [
          "Hasanuddin University's Community Service Program (KKN) deploys thousands of students whose activities are covered by local and national media. The publication team had to track, collect and summarize thousands of published articles, and doing it by hand took days.",
        ],
      },
      {
        id: "architecture",
        title: "Multi-channel architecture & Cloudflare Workers",
        paras: [
          "I built an automated recap pipeline with its backend on Cloudflare Workers. It accepts news links from three inputs: a public Google Form on the KKN website for students, an internal Google Form for the Media & Data team, and a Telegram bot that is both the processing hub and the monitoring interface.",
          "Every link submitted through Google Forms is routed to Telegram so the team can watch reports arrive in real time. The AI-powered backend then reads each article, extracts the key data points and logs a structured summary straight into Google Sheets, cutting processing time from several days to minutes.",
        ],
      },
      {
        id: "workflow",
        title: "Interface showcase & system workflow",
        paras: [
          "Telegram input: the team can send up to 10 links in one message, and the bot replies with the live processing status of each link.",
          "Google Form alternative: every form submission is forwarded to the Telegram bot, which turns Telegram into a monitoring dashboard for the whole extraction process.",
          "Structured storage: when the AI reads a link successfully, the names, locations and summary are written into the “Data KKN” tab in Google Sheets.",
          "Error handling: links that fail go to a “Link Gagal Diproses” tab with the reason, usually a Gemini API rate limit, an anti-bot news portal, or an article that never mentions “KKN 116 Unhas”.",
        ],
        gallery: [2, 2],
        note: "This system was built for internal use by the Hasanuddin University publication team and is not publicly accessible.",
      },
    ],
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
    cover: blob("ae2bf19d-0aec-4d15-bb9c-c4d949e472d7.jpg")[0],
    facts: [
      { k: "Type", v: "Chrome extension · Personal project" },
      { k: "Status", v: "In active development (2026)" },
      { k: "Role", v: "Creator · Full-stack developer" },
      { k: "Deliverable", v: "Extension package, minimalist UI system" },
    ],
    stack: ["JavaScript / TypeScript", "Chrome Extension API (MV3)", "HTML/CSS"],
    sections: [
      {
        id: "challenge",
        title: "Overview & the productivity challenge",
        paras: [
          "I built StudyBuddy out of a personal need for a lightweight, distraction-free focus tool that lives in the browser.",
          "With every interface competing for attention, staying focused during independent study or work is hard. The Pomodoro technique breaks work into focused intervals separated by short breaks, and StudyBuddy brings it into everyday browsing.",
        ],
      },
      {
        id: "architecture",
        title: "Extension architecture & feature design",
        paras: [
          "Built on Manifest V3, StudyBuddy focuses on an intuitive experience, quick timer controls and minimal resource use, so users can follow their work and rest cycles without leaving what they are doing.",
        ],
        note: "StudyBuddy is in active development. Features, UI and documentation are still being refined before the public release.",
      },
    ],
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
    cover: blob("794e0c9f-94be-4686-9ae2-bc0b8d8b467c.webp")[0],
    facts: [
      { k: "Type", v: "Website development" },
      { k: "Status", v: "In active development (2026)" },
      { k: "Role", v: "Design & development" },
      { k: "Deliverable", v: "Responsive web platform, booking calendar UI" },
    ],
    stack: ["Next.js", "React"],
    sections: [
      {
        id: "challenge",
        title: "Portfolio visualization & reservation challenges",
        paras: [
          "Pixelbooth rents out photobooths and needs an engaging visual storefront with a frictionless rental process. The main challenge is letting prospective clients check availability on their own, so fewer conversations are spent asking whether a date is free.",
        ],
      },
      {
        id: "calendar",
        title: "Frontend architecture & interactive calendar",
        paras: [
          "I am building the frontend with Next.js and React. The centerpiece is an interactive booking calendar that lets users see open dates, pick a schedule and start a booking in as few steps as possible.",
        ],
        note: "Pixelbooth is in active development. The interface and booking integrations are still being refined before launch.",
      },
    ],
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
    cover: blob("cb7a52d8-5e28-48a9-91da-47ae4a1f1ac8.jpg")[0],
    images: blob(
      "a050980f-6241-43aa-be65-48bfe914c68c.jpg",
      "219bfcce-13c2-447c-9ab5-b4fbd300ea37.jpg",
      "95b950cf-8ff5-42c2-96cf-b35451e81457.jpg",
      "33e8d64f-2a2a-4b26-8486-e7a0605d95f9.png",
      "10ee2aee-83b7-4087-abca-765760b59979.png",
    ),
    live: { label: "Happy Kamper", href: "https://happykamper.io/id" },
    facts: [
      { k: "Type", v: "B2B SaaS platform & marketplace" },
      { k: "Role", v: "Product & growth" },
      { k: "Timeline", v: "May 2026 — now" },
      { k: "Deliverable", v: "QA reports, provider issue pipeline, Bahasa microcopy" },
    ],
    stack: ["Web platform", "iOS TestFlight", "CRM pipeline"],
    sections: [
      {
        id: "platform",
        title: "Platform ecosystem & provider management",
        paras: [
          "Happy Kamper is a B2B SaaS and marketplace for children's activity centers with a wide network of providers. Keeping a dual B2B and B2C business stable means flawless releases, rigorous testing and fast, structured answers to every issue partners report.",
        ],
        gallery: [3],
      },
      {
        id: "scope",
        title: "Scope of work: QA, CRM & UX audit",
        paras: [
          "I designed a dedicated CRM flow for provider case reports, turning scattered operational complaints into one ticketing pipeline between partners and the internal team.",
          "I also run QA end to end: writing test cases, regression testing the web platform and the iOS TestFlight app, and mapping structured bug reports for developers. On top of that I audit UX microcopy across the product, including the internal chatbot, so it reads clearly for providers and families.",
        ],
        gallery: [2],
        note: "Some of this work, including provider data and internal workflows, is confidential under Happy Kamper's policies, so not every detail or visual can be shown here.",
      },
    ],
    next: "revalue-academy",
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
    cover: blob("8b1bd565-4949-46d9-86b9-0eb4bbdd8585.jpg")[0],
    images: blob(
      "fa49c04a-061d-44e0-978b-3ffa31e7326e.jpg", "fa3becdf-43b8-414f-a240-f6c489cb8c1c.jpg", "d7bfa3c7-8204-491e-8748-fa9872a3a802.jpg",
      "44c05974-77b5-4ca5-a297-5ee4f77a1634.jpg", "e7849e18-605f-4f1f-878a-717a4a738727.jpg", "830cdd09-35b7-4d9b-9e71-3b1a5a158eb0.jpg",
      "09e97067-4cad-4e74-8b28-29fb2ba84be8.jpg", "1168f7ee-285a-4f8f-8cbf-ef5de0a9bd43.jpg", "20eaf60a-f767-4e73-9e3d-1271c3094c78.jpg",
      "a56ccb05-1808-417b-ba5c-38f5937c8e37.jpg", "043e5891-0afd-4419-81e9-b8de5515ac01.jpg", "92cd6f5b-0b84-45d6-9f5a-d8d36fc6adc3.jpg",
      "70d0d05f-e581-4a0c-a2ac-fb3fdc09b3cc.jpg", "53a4883f-9072-4a7f-b53b-7650ef64b730.jpg", "a09bf40a-483c-4fc3-85c7-f4b741ef86b2.jpg",
    ),
    live: { label: "View on Instagram", href: "https://www.instagram.com/revalue.academy/" },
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
        gallery: [1, 4],
      },
      {
        id: "workflow",
        title: "AI-driven design workflow",
        paras: [
          "Through intensive R&D we brought generative AI directly into the design process. To avoid low-quality “AI slop”, we built a framework that combines prompt engineering, visual semiotics and strict brand guidelines, with curated assets from platforms like Freepik to keep a bespoke look.",
        ],
        gallery: [3, 3],
      },
      {
        id: "impact",
        title: "Impact & scaling",
        paras: [
          "The system cut production to under an hour per post, so live news could be covered immediately. That speed and visual authority drove the main account from 8,000 to 80,000 followers.",
        ],
        gallery: [2, 2],
      },
    ],
    next: "machinetalks",
  },
  {
    slug: "machinetalks",
    index: "D02",
    category: "Social Media",
    year: "",
    kind: "design",
    title: "Machinetalks.id",
    summary:
      "Visual content design and editorial strategy that turns complex mechanical engineering concepts into engaging, accessible educational content.",
    cover: blob("39df64d4-13ff-42e7-8ec3-26d073382f70.jpg")[0],
    images: blob(
      "23f9aa68-b395-4feb-bb6d-a60cf5b50b21.jpg", "92ed764e-1785-40ab-9873-8bad6e2c0665.jpg", "cd61109b-a5f5-4ca0-8623-116fef2c2571.jpg",
      "3a0f82c4-c494-4548-838f-8b943a2d32a4.jpg", "fd9328d1-8d2b-448f-a8df-90fbe20fedc7.jpg", "ca3be07c-a5ad-4894-a27a-4081f0e25e5f.jpg",
      "2105e57b-5814-4a0d-b3b2-8ab95ecb5ed9.jpg", "a335eaf1-e193-4288-a487-b66a7fca5640.jpg", "1c868393-f65b-455a-9fee-a85b7699ea60.jpg",
      "2c95fbde-c0f8-4269-b926-8ddf9fb73f01.jpg", "9b618880-b515-4b7c-ab21-28497b5eb99e.jpg",
    ),
    live: { label: "View on Instagram", href: "https://www.instagram.com/machinetalks.id/" },
    facts: [
      { k: "Category", v: "Mechanical engineering content" },
      { k: "Role", v: "Content designer" },
      { k: "Tools", v: "Figma, Generative AI" },
      { k: "Deliverables", v: "Technical infographics, educational carousels" },
    ],
    sections: [
      {
        id: "bridge",
        title: "Bridging tech & design",
        paras: [
          "Mechanical engineering concepts such as thermodynamics, centrifugal pumps, HVAC systems and CAD modeling are dense and technical. My work at Machinetalks breaks these principles down into clean, visually compelling carousels while keeping strict technical accuracy.",
        ],
        gallery: [1, 4],
      },
      {
        id: "approach",
        title: "Editorial & visual approach",
        paras: [
          "By pairing a structured visual hierarchy with AI-assisted technical illustrations, Machinetalks turns rigid engineering subjects into digestible content that sparks discussion among engineering students and industry professionals.",
        ],
        gallery: [3, 3],
      },
    ],
    next: "kkn-unhas-116",
  },
  {
    slug: "kkn-unhas-116",
    index: "D03",
    category: "Social Media",
    year: "2026",
    kind: "design",
    title: "KKN Unhas Batch 116",
    summary: "A modular design system and publication identity for Hasanuddin University's Batch 116 Community Service Program (KKN).",
    cover: blob("78022daf-5b17-429d-b72c-180823281236.jpg")[0],
    images: blob(
      "f08ad139-464a-4d70-9982-754cd1582527.jpg", "e4c31cbb-3cc5-433d-89fa-45ef52affa21.jpg", "a9199bb7-f2cf-49d1-8ba6-920d07951ea6.jpg",
      "df2d2e5a-63a1-49a4-ad5d-d7e2e87c2c86.jpg", "434092aa-9dfb-448c-82fe-0bb166baba84.jpg", "d22bbafc-d60c-48eb-8bbb-9052d1228760.jpg",
      "70b4782c-6afc-48fa-aa21-b7deea1582c6.jpg", "552d5f15-51ab-425a-8004-194b0378344b.jpg", "c442de00-6cb9-4d07-ac8c-0e6ee18cd0af.jpg",
      "9a5f6035-4612-4244-b701-d3081f541545.jpg", "18c05a10-2926-454d-a228-5309bafc2590.jpg",
    ),
    live: { label: "View on Instagram", href: "https://www.instagram.com/kkn_unhas/" },
    facts: [
      { k: "Category", v: "Social media branding" },
      { k: "Role", v: "Tech support & graphic designer" },
      { k: "Tools", v: "Figma" },
      { k: "Deliverables", v: "Standardized visual templates" },
    ],
    sections: [
      {
        id: "brief",
        title: "Standardizing university program publications",
        paras: [
          "Communicating with thousands of students needs a scalable, adaptive and visually consistent design system across the official KKN Unhas Instagram account.",
        ],
        gallery: [1, 4],
      },
      {
        id: "system",
        title: "A modular template system",
        paras: [
          "I built a modular template system that covers the whole flow of information, from announcements and infographics to a monochrome special edition featuring the iconic regional architecture of each deployment area, such as North Toraja, Bone, Takalar and Maros.",
          "With one unified approach, the social media team could produce and update critical information in minutes while every official publication kept a cohesive, professional standard.",
        ],
        gallery: [3, 3],
      },
    ],
    next: "profil-kota-makassar",
  },
  {
    slug: "profil-kota-makassar",
    index: "D04",
    category: "Book Layout",
    year: "",
    kind: "design",
    title: "Profil Kota Makassar 2026",
    summary:
      "An official publication layout for the Makassar City Profile, pairing clean editorial design with AI-generated 3D isometric architecture such as Balaikota Makassar.",
    cover: blob("c87ddc46-c75e-4e96-adc4-dd312b6f3f3f.jpg")[0],
    images: blob(
      "5ed81e5c-8f26-46fc-967f-4c0a4e78d80c.jpg", "b420c83c-8da7-4298-b0e9-168632fbb728.jpg", "fc631451-37c9-4489-acc0-8b3d1c28574b.jpg",
      "6a92a4dc-336a-4139-b66c-f49be23d1f5e.jpg", "c3a30668-8a2a-4298-9d8b-bd2024a70636.jpg", "f8bf86f0-1f31-40c3-b8ca-8137c25a2aba.jpg",
      "c17c4668-7fe1-4216-8c46-39c1ab6cf5a5.jpg", "55320bec-37b8-44bc-8cb8-2d24747fcec9.jpg", "c9c769c2-4838-471e-ac19-fe25b720e6de.jpg",
      "de2d7554-54d6-4eb2-9bd9-8caeb3169afd.jpg",
    ),
    facts: [
      { k: "Type", v: "Government publication & editorial design" },
      { k: "Role", v: "Layout designer" },
      { k: "Tools", v: "Canva, Generative AI" },
      { k: "Deliverables", v: "Print-ready book layout, 3D isometric assets" },
    ],
    sections: [
      {
        id: "spreads",
        title: "Selected spreads",
        paras: [],
        gallery: [1, 3, 3, 3],
      },
    ],
    next: "dribbble-shots",
  },
  {
    slug: "dribbble-shots",
    index: "D05",
    category: "Design Showcase",
    year: "",
    kind: "design",
    title: "Dribbble Shots",
    summary:
      "A collection of UI/UX explorations and interface concepts, from mobile apps to web dashboards, published on Dribbble.",
    cover: blob("4d48d088-37ca-4b12-bb70-cd52c34b8ae8.jpg")[0],
    images: blob(
      "2e7dbce5-c571-4bdb-a1cf-7b5c1fda2c53.jpg", "2b81bf1f-0b53-4f65-a55a-b9928862e178.jpg", "612ff4b6-da05-4e9d-9248-b146051d2fb5.jpg",
      "691db172-b027-49a4-9cd8-a1cd404ba1e5.jpg", "78b8111d-4aef-43e5-a368-524423f70f31.jpg", "a1726506-8460-49e4-99ee-ed8fb7223001.jpg",
      "62099278-ec93-4736-8160-83f2b02469cf.jpg", "e0b7905b-c1a1-44e6-81f2-206e98ceff7d.jpg",
    ),
    facts: [
      { k: "Type", v: "UI/UX exploration & concept" },
      { k: "Role", v: "UI/UX designer" },
      { k: "Tools", v: "Figma" },
      { k: "Deliverables", v: "UI mockups, interface concepts" },
    ],
    sections: [
      {
        id: "shots",
        title: "Selected shots",
        paras: [],
        gallery: [2, 3, 3],
      },
    ],
    next: "identitas-unhas",
  },
  {
    slug: "identitas-unhas",
    index: "D06",
    category: "Social Media",
    year: "",
    kind: "design",
    title: "Identitas Unhas",
    summary:
      "Visual assets and social media carousels for Identitas Unhas, pairing engaging graphic design with thematic copywriting.",
    cover: blob("395c8548-2f77-4014-a6e1-b8cf992ffaa4.jpg")[0],
    images: blob(
      "27357933-1e9e-4a6a-95df-12751aebaaf1.jpg", "253b7219-e843-4aee-9c75-34b912cf6728.jpg", "afd31dfd-badb-4243-b707-4d98569836e9.jpg",
    ),
    live: { label: "View on Instagram", href: "https://www.instagram.com/identitas_unhas/" },
    facts: [
      { k: "Type", v: "Social media & editorial content" },
      { k: "Role", v: "Graphic designer" },
      { k: "Tools", v: "Figma" },
      { k: "Deliverables", v: "Editorial carousel" },
    ],
    sections: [
      {
        id: "carousels",
        title: "Selected carousels",
        paras: [],
        gallery: [3],
      },
    ],
    next: "diskominfo-intern-website",
  },
];

export const designTiles = projects
  .filter((p) => p.kind === "design")
  .map((p) => ({ slug: p.slug, title: p.title, category: p.category.charAt(0) + p.category.slice(1).toLowerCase(), img: p.cover }));

export type Post = {
  slug: string;
  date: string;
  read: string;
  category: string;
  title: string;
  excerpt: string;
  cover?: string;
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
    cover: "https://5yw1bkgywssiobkc.public.blob.vercel-storage.com/5e518975-53fe-458f-af64-fa669edacda9.jpg",
  },
  {
    slug: "kkn-news-recap-system",
    date: "2026.08",
    read: "5 min",
    category: "Automation",
    title: "Building an automated news recap system during KKN",
    excerpt: "How a Telegram bot and Google Forms turned scattered field reports into daily news recaps for the KKN office.",
    cover: "https://5yw1bkgywssiobkc.public.blob.vercel-storage.com/2ec5baaa-d763-4153-a665-66b35b7107ba.jpg",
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
