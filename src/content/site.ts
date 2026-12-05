// ─────────────────────────────────────────────────────────────
// All page copy lives here. Edit values freely; the layout adapts.
// Archflow: ready-made AI automation products + custom builds.
// ─────────────────────────────────────────────────────────────

export type Accent = "lime" | "magenta" | "cyan" | "violet";

export const site = {
  name: "Archflow",
  descriptor: "AI Automations",
  headline: "We turn repetitive work into systems that run on their own.",
  /** The hero types the headline out in two parts; the second is shown in the gradient. */
  headlineLead: "We turn repetitive work into ",
  headlineAccent: "systems that run on their own.",
  tagline:
    "Archflow sells ready-made AI automations and builds custom ones for your team: AI agents and workflows connected to the tools you already run on, like CRMs, spreadsheets, GitHub, Discord, LinkedIn and Google Calendar. Every system is built with routing, duplicate handling and error recovery, so it runs unattended in production.",
  location: "Karachi, Pakistan · Working remotely worldwide",
  email: "archflowaiautomation@gmail.com",
  /** Shown as written; `phoneHref` is the dialable international form. */
  phone: "+92 330 9993475",
  phoneHref: "tel:+923309993475",
  /** "Book a demo" buttons open this scheduling page. */
  demoUrl: "https://calendly.com/ramaishar-24/30min",
  logo: "/brand/archflow-logo.png",
  // A link with an empty href is hidden.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/arch-flow-ai-automations", accent: "cyan" as Accent },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596688005422", accent: "magenta" as Accent },
  ],
  nav: [
    { label: "Products", href: "#products" },
    { label: "Custom", href: "#custom" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};

/** Opens the visitor's mail app with a prefilled subject. */
export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const marqueeWords = [
  "AI Agents",
  "Workflow Automation",
  "Content Engines",
  "QA Agents",
  "Hiring Pipelines",
  "CRM Automation",
  "n8n",
  "Claude & Gemini",
  "FastAPI",
  "Runs on its own",
];

/**
 * One slide of a product card's media gallery. Paths are under /public.
 * Media is shown whole inside a 3:2 frame; any gap takes the card's background colour.
 * A video can set `bg` to use a different letterbox colour (for example the thumbnail's).
 */
export type ProjectMedia =
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | { type: "video"; src: string; poster?: string; label: string; bg?: string };

export type Product = {
  title: string;
  /** Team or function the product serves, shown above the title. */
  category: string;
  description: string;
  tags: string[];
  accent: Accent;
  /** Live demo link, if there is one. */
  demo?: string;
  /** Slides shown at the top of the card. One slide renders plainly; more become a scrollable gallery. */
  media?: ProjectMedia[];
};

export const products: Product[] = [
  {
    title: "Multi-Agent LinkedIn Content Engine",
    category: "Marketing",
    description:
      "Turns a LinkedIn profile into a brand voice and visual baseline, then writes posts from AI-suggested trends, documents, voice notes or video. Five agents (Strategy, Core Content, LinkedIn Adaptation, QA Critic, Visual Generation) hand off to a campaign manager where you approve, schedule and publish.",
    tags: ["LangGraph", "Gemini", "FastAPI", "pgvector", "LinkedIn API"],
    accent: "lime",
    demo: "https://content-engine-automation.vercel.app",
    media: [
      {
        type: "image",
        src: "/images/linkedin-content-engine-thumbnail.jpg",
        width: 1536,
        height: 1024,
        alt: "Multi-Agent LinkedIn Content Engine: Research, Writing, Design and Publishing agents around a LinkedIn engine. Targeted trends and insights, engaging post ideas, custom visuals and brand style, scheduled publishing, higher engagement",
      },
      {
        type: "video",
        src: "/videos/linkedin-content-engine-demo.mp4",
        poster: "/videos/linkedin-content-engine-poster.jpg",
        label: "Multi-Agent LinkedIn Content Engine demo",
        bg: "#fbe2dc",
      },
    ],
  },
  {
    title: "ARIA: GitHub-Triggered QA Agent",
    category: "Engineering",
    description:
      "Runs on every push, pull request or Vercel deployment. It reads the diff, writes targeted Playwright and pytest tests for just the changed code, runs them in CI and posts results to Discord with a link to the run. A failed test holds the merge, so test coverage keeps up with the codebase.",
    tags: ["Claude", "Playwright", "pytest", "n8n", "GitHub Actions", "Discord"],
    accent: "magenta",
    media: [
      {
        type: "image",
        src: "/images/aria-qa-agent-thumbnail.jpg",
        width: 1536,
        height: 1024,
        alt: "ARIA QA Agent: a robot reads GitHub diffs, runs unit, UI, API and accessibility tests, and reports to Discord and ClickUp. Smart test selection, AI-powered analysis, clear bug reports, faster feedback, end-to-end automation",
      },
      {
        type: "image",
        src: "/images/aria-qa-agent-discord.png",
        width: 898,
        height: 447,
        alt: "ARIA QA run reports in Discord: per-test results, trigger source (push or Vercel deployment), tests created, run, passed and failed, and a link to the GitHub Actions run; one failed run holds the merge",
      },
    ],
  },
  {
    title: "PM/QA Assistant Agent",
    category: "Product & QA",
    description:
      "Point it at a live URL and it audits the app, then posts a Live QA Report to Discord with findings ranked Critical to Low. It runs your pytest and Playwright regression suites on a schedule, keeps run history in MongoDB, and opens or updates ClickUp tasks so nothing goes untracked.",
    tags: ["pytest", "Playwright", "MongoDB", "Discord", "ClickUp"],
    accent: "cyan",
    media: [
      {
        type: "image",
        src: "/images/pm-qa-assistant-thumbnail.jpg",
        width: 1536,
        height: 1024,
        alt: "PM/QA Assistant Agent: plan, test, improve. A robot teammate handling project management (create tasks, track progress, update stakeholders), QA and testing (review code, run tests, log issues) and reports (summarize results, highlight risks, suggest improvements)",
      },
      {
        type: "image",
        src: "/images/pm-qa-assistant-discord.png",
        width: 805,
        height: 428,
        alt: "PM/QA Assistant Agent posting a Live QA Report in Discord for a deployed app: an HTML report attachment and a summary of 44 findings by severity",
      },
    ],
  },
  {
    title: "Social Media Post Automation",
    category: "Marketing",
    description:
      "Google Sheets is the single source of truth, with reference text, article links and an image per row. Click Create and ChatGPT writes a platform-ready post while Gemini renders a matching graphic. Click Publish and the caption and image go straight to LinkedIn.",
    tags: ["n8n", "ChatGPT", "Gemini", "Google Sheets", "AWS S3", "LinkedIn API"],
    accent: "violet",
    media: [
      {
        type: "image",
        src: "/images/social-media-post-automation-cover.jpg",
        width: 1536,
        height: 1024,
        alt: "Social Media Post Automation: a robot at a laptop with a content calendar, publishing to LinkedIn, Instagram, X and YouTube. Plan, create, schedule, grow. Save time, boost engagement, automate workflow, grow your brand",
      },
      {
        type: "image",
        src: "/images/social-media-post-automation-n8n.jpg",
        width: 1890,
        height: 769,
        alt: "n8n canvas for the Social Media Post Automation workflow: Google Sheets trigger, OpenAI agent, Gemini image generation, S3 upload and LinkedIn post",
      },
    ],
  },
  {
    title: "AI Applicant Tracking System",
    category: "Hiring",
    description:
      "Takes candidates from a Google Form to a shortlist with no manual review. Gemini scores each resume against the job description, shortlists everyone above your threshold and sends calendar invites. Duplicate-safe by candidate ID.",
    tags: ["n8n", "Gemini", "Google Forms", "Calendar API"],
    accent: "cyan",
    media: [
      {
        type: "image",
        src: "/images/ai-applicant-tracking-system-card.jpg",
        width: 1672,
        height: 1115,
        alt: "AI Applicant Tracking System cover: a robot screens candidates, marking them shortlisted, under review or rejected",
      },
    ],
  },
  {
    title: "Affiliate CRM Pipeline",
    category: "Sales",
    description:
      "A staged pipeline in Bigin by Zoho for performance-marketing teams. Form submissions move buyers through acquisition, onboarding and engagement stages automatically, and repeat submissions become new records instead of overwriting old ones.",
    tags: ["Bigin by Zoho", "CRM", "Workflow triggers", "KPI tracking"],
    accent: "violet",
    media: [
      {
        type: "image",
        src: "/images/affiliate-crm-pipeline-card.jpg",
        width: 1672,
        height: 1115,
        alt: "Affiliate CRM Pipeline cover: a funnel moves people from leads to contacts, affiliates, active and partners, feeding a CRM dashboard. Attract, track, nurture, convert",
      },
      {
        type: "image",
        src: "/images/affiliate-crm-kpi-map.png",
        width: 1050,
        height: 515,
        alt: "Bigin Affiliates flow: acquisition, onboarding and engagement stages mapped to process owners and KPIs",
      },
    ],
  },
  {
    title: "Discord Meeting Scheduler",
    category: "Operations",
    description:
      "One slash command in Discord. Gemini pulls attendees, date, time, timezone and title out of plain language, creates the Google Calendar event, sends the invites and confirms back in the channel.",
    tags: ["FastAPI", "Gemini", "Discord API", "Google Calendar"],
    accent: "lime",
    media: [
      {
        type: "image",
        src: "/images/discord-meeting-scheduler-card.jpg",
        width: 1672,
        height: 1115,
        alt: "Discord Meeting Scheduler cover: a robot turns a /schedule command into a calendar booking and a 'Meeting Scheduled' confirmation. Natural language scheduling, instant notifications, Google Meet integration",
      },
      {
        type: "image",
        src: "/images/discord-meeting-scheduler.jpg",
        width: 945,
        height: 453,
        alt: "Discord meeting agent reply after a /schedule command: event title, date, duration, attendees, Google Meet link and calendar event, with invites sent via Gmail",
      },
    ],
  },
];

export type ServiceIcon = "bot" | "workflow" | "users" | "shield";

export const custom = {
  heading: "Need something that doesn't exist yet?",
  intro:
    "If none of the products fits, we build one around your process. You get a system designed for how your team actually works, tested before it ships, and documented so it never becomes a black box.",
  services: [
    {
      icon: "bot" as ServiceIcon,
      title: "AI agents & multi-agent pipelines",
      body: "Agents built on Claude and Gemini that coordinate, pass work between each other and recover from failures without a person stepping in.",
      accent: "lime" as Accent,
    },
    {
      icon: "workflow" as ServiceIcon,
      title: "Workflow automation",
      body: "n8n, Make and FastAPI workflows that link your apps together and remove copy-paste work, with clean routing and real error handling.",
      accent: "cyan" as Accent,
    },
    {
      icon: "users" as ServiceIcon,
      title: "CRM, sales & ops",
      body: "Pipelines, lead routing, hiring flows and scheduling that keep records clean and move people through stages automatically.",
      accent: "magenta" as Accent,
    },
    {
      icon: "shield" as ServiceIcon,
      title: "QA & testing automation",
      body: "AI-written Playwright and pytest suites, scheduled audits and CI gates, so a bad release doesn't reach production.",
      accent: "violet" as Accent,
    },
  ],
};

export const processSteps = [
  {
    step: "01",
    title: "Map",
    body: "We start from how the work happens today: who does what, in which tools, and where it breaks.",
  },
  {
    step: "02",
    title: "Design",
    body: "We design the flow: the decision points, the agents, the data each step needs and what happens when something fails.",
  },
  {
    step: "03",
    title: "Build & test",
    body: "We build it on your stack and test it the way a QA engineer would, including the edge cases.",
  },
  {
    step: "04",
    title: "Orchestrate",
    body: "We connect the agents and tools into one system: routing, hand-offs, shared state, retries and error recovery, so every part works together.",
  },
  {
    step: "05",
    title: "Run",
    body: "We ship it, monitor it and hand it over with documentation. From then on it runs on its own.",
  },
];

export const about = {
  heading: "Automation that runs unattended, in production.",
  paragraphs: [
    "Archflow builds the systems that take repetitive work off your team's plate. Some ship as ready-made products you can deploy in days. Others are built from scratch around a process only your business has.",
    "We don't just connect no-code blocks. Our systems use coordinated AI agents with duplicate handling and real error recovery, because that's what makes automation safe to leave running without supervision.",
    "Archflow was founded by Ramaisha Rehman, who has a background in QA and product management. That's why every project starts by mapping the real workflow and ends with testing, so automations don't quietly break later.",
  ],
};

export const stats = [
  { value: 7, suffix: "", label: "Automation systems in production" },
  { value: 5, suffix: "", label: "AI agents in one content pipeline" },
  { value: 4, suffix: "+", label: "Years automating workflows" },
  { value: 12, suffix: "+", label: "APIs and platforms integrated" },
];

export const skillGroups = [
  {
    title: "AI & Agents",
    accent: "lime" as Accent,
    items: ["LangGraph", "Claude API & Agent SDK", "Gemini AI", "Multi-agent orchestration", "Prompt engineering", "RAG"],
  },
  {
    title: "Workflow & Platforms",
    accent: "cyan" as Accent,
    items: ["n8n", "Make.com", "LinkedIn API", "Google Calendar & Sheets", "Slack & Discord APIs", "Zoho / Bigin CRM"],
  },
  {
    title: "Backend & Data",
    accent: "magenta" as Accent,
    items: ["Python", "FastAPI", "PostgreSQL & pgvector", "MongoDB", "AWS S3", "CI/CD"],
  },
  {
    title: "Quality",
    accent: "violet" as Accent,
    items: ["Playwright", "pytest", "GitHub Actions", "Scheduled audits", "Requirements analysis"],
  },
];
