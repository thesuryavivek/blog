// All site content lives here. Edit this file, not the pages.

export const SITE_TITLE = "Surya Vivek";
export const SITE_DESCRIPTION =
  "Surya Vivek Janjam is a software engineer in Hyderabad, India, working on data, queues, real-time systems and infrastructure.";

export const EMAIL = "hello@suryavivek.dev";

export const LINKS = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: "GitHub", href: "https://github.com/thesuryavivek" },
  { label: "LinkedIn", href: "https://linkedin.com/in/thesuryavivek" },
];

export const INTRO =
  "Software engineer. I work on the parts of a product people don't see, like data, queues and infrastructure, until they just work.";

export const META = [
  { label: "Now", value: "SDE, Lucidus" },
  { label: "Where", value: "Hyderabad, India" },
  { label: "Local", value: "clock" }, // replaced by a live IST clock
  { label: "Since", value: "2024, professionally" },
];

// Newest first. `metric` is the short tag on the right of each row.
export type Work = {
  year: string;
  title: string;
  where: string;
  metric: string;
  body: string;
};

export const WORK: Work[] = [
  {
    year: "2026",
    title: "Multiplayer turn-based game",
    where: "Lucidus",
    metric: "SSE",
    body: "A multiplayer turn-based game with turn timers kept in sync across every player and live in-game chat, all streamed over Server-Sent Events.",
  },
  {
    year: "2026",
    title: "Mongo → Postgres migration",
    where: "Lucidus",
    metric: "RDS",
    body: "Planned and ran the migration of legacy data from MongoDB Atlas to PostgreSQL on AWS RDS, mapping every document onto a newly designed relational schema.",
  },
  {
    year: "2026",
    title: "Student behaviour report",
    where: "Lucidus",
    metric: "LLM",
    body: "An LLM-powered report that turns raw product analytics into behavioural insights people can act on.",
  },
  {
    year: "24–26",
    title: "LISO",
    where: "InterviewBuddy",
    metric: "0 → 10K",
    body: "A load-based infrastructure scaler and orchestrator for Kubernetes on DigitalOcean. Scales from zero to 10K+ jobs and back down, so cost follows load.",
  },
  {
    year: "24–26",
    title: "MCSF",
    where: "InterviewBuddy",
    metric: "led",
    body: "Modular Capabilities & Services Framework. Split a monolithic mock-interview product into reusable, configurable capabilities for different clients.",
  },
  {
    year: "24–26",
    title: "S3 → Spaces",
    where: "InterviewBuddy",
    metric: "4 TB",
    body: "Migrated more than 4TB of production data from AWS S3 to DigitalOcean Spaces with zero data loss and minimal disruption.",
  },
  {
    year: "24–26",
    title: "Express → NestJS",
    where: "InterviewBuddy",
    metric: "+50%",
    body: "Ported the backend from vanilla-JS Express to NestJS and TypeScript. Developer productivity rose by more than half.",
  },
  {
    year: "24–26",
    title: "Real-time room logging",
    where: "InterviewBuddy",
    metric: "ws",
    body: "WebSocket-based activity logging for virtual interview rooms, for live monitoring and post-session analysis. Also: PostgreSQL schema redesign, production deploys and first-line incident response.",
  },
  {
    year: "2024",
    title: "Video pipeline, chat & whiteboard",
    where: "Intern",
    metric: "async",
    body: "An asynchronous FFmpeg + Bull Queue video conversion pipeline, plus real-time chat and a collaborative Fabric.js whiteboard.",
  },
];

export const PATH = [
  { years: "2026—", role: "Software Development Engineer", where: "Lucidus" },
  { years: "2024—26", role: "Associate Software Engineer", where: "InterviewBuddy" },
  { years: "2024", role: "Software Engineering Intern", where: "InterviewBuddy" },
  { years: "2020—24", role: "B.Tech, Computer Science", where: "Pragati Engg. College" },
];

export const TOOLS = {
  primary: ["TypeScript", "NestJS", "Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS", "DigitalOcean"],
  also: [
    "React", "Next.js", "Angular", "Tailwind", "Express", "Server-Sent Events", "WebSockets",
    "MySQL", "SQLite", "MongoDB", "FFmpeg", "Bull Queue", "Hasura", "Dokploy", "Portainer", "Vercel",
  ],
};
