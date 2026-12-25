import { existsSync, readFileSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import path from "node:path";
import { Pool } from "pg";

const envPath = path.join(process.cwd(), ".env");
const envRaw = readFileSync(envPath, "utf8");
for (const line of envRaw.split(/\r?\n/)) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m) {
    process.env[m[1].trim()] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const DATA_DIR = path.join(process.cwd(), "..", "data");
const PROJECTS = JSON.parse(
  readFileSync(path.join(process.cwd(), "scripts", "data", "projects.json"), "utf8"),
);

// Prefer ../data/*.json; fall back to the row already stored in Neon so the
// script keeps working after the JSON files were retired.
async function readDataJson(name) {
  const filePath = path.join(DATA_DIR, name);
  if (existsSync(filePath)) {
    const raw = readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
    return JSON.parse(raw);
  }
  const domainKey = name.replace(/\.json$/, "");
  const res = await pool.query(
    `SELECT data FROM portfolio_domains WHERE domain_key = $1`,
    [domainKey],
  );
  if (!res.rows[0]) {
    throw new Error(`No ${filePath} and no "${domainKey}" row in portfolio_domains`);
  }
  return res.rows[0].data;
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function run() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_domains (
      domain_key TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS dashboard_activity (
      id SERIAL PRIMARY KEY,
      kind TEXT NOT NULL,
      domain TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const site = await readDataJson("site.json");
  site.name = "Md. Sayed Sheikh";
  site.shortName = "SAYED";
  site.title = "SAYED | Full Stack Developer & AI/ML Engineer";
  site.description = "Portfolio of Md. Sayed Sheikh, Full Stack Developer and CSE student building Next.js, TypeScript, Node.js, and practical ML applications.";
  site.author = {
    name: "Md. Sayed Sheikh",
    role: "Full Stack Developer & AI/ML Engineer",
    email: "sayedsheikh9@gmail.com",
    phone: "+880 1700-000000",
    location: "Bangladesh · Remote Worldwide",
  };
  site.videoResume = {
    pill: "Video Resume",
    heading: "2-Minute Intro",
    subtitle: "A quick walkthrough of my designation, 30-second journey, and what I am learning next.",
    durationLabel: "Under 2 min",
    embedUrl: "",
    chapters: [
      {
        id: "vr-1",
        time: "0:00",
        title: "Designation & Focus",
        summary: "Full Stack Developer and CSE student building reliable web products with Next.js, TypeScript, Node.js, and PostgreSQL.",
      },
      {
        id: "vr-2",
        time: "0:25",
        title: "30-Second Journey",
        summary: "Started with HTML, CSS, and JavaScript in 2020, moved into React and MERN systems, and now ship full-stack Next.js and ML-backed tools.",
      },
      {
        id: "vr-3",
        time: "1:05",
        title: "Learned & Future Plans",
        summary: "Learned full-stack architecture, Stripe billing, OCR/PDF workflows, and Neon PostgreSQL. Next I am diving deeper into distributed backends and applied ML systems.",
      },
    ],
  };

  const hero = {
    greeting: "Based in Dhaka · Open to new projects",
    headline: "Sayed Sheikh",
    highlight: "Full Stack & AI/ML Engineer",
    description: "I build fast, reliable web products, explore practical AI, and turn ambitious ideas into software people genuinely love to use.",
    primarySocialId: "github",
    secondarySocialId: "linkedin",
    ctas: [
      {
        id: "cta-github",
        label: "GitHub",
        url: "https://github.com/sayedio",
        variant: "secondary",
        icon: "AiOutlineGithub",
        external: true,
      },
      {
        id: "cta-linkedin",
        label: "LinkedIn",
        url: "https://linkedin.com/in/SayedSheikh",
        variant: "secondary",
        icon: "AiFillLinkedin",
        external: true,
      },
    ],
  };

  const header = await readDataJson("header.json");
  // The resume is hosted on Google Drive and opened in a new tab (no /resume page).
  header.cta = {
    ...header.cta,
    url: "https://drive.google.com/file/d/1Www16UI15dM4IxGQVpnY9vdeZy4fe-8u/view?usp=sharing",
  };
  const sideNav = await readDataJson("side-nav.json");
  const footer = await readDataJson("footer.json");
  const techStack = await readDataJson("tech-stack.json");
  const social = await readDataJson("social.json");

  const about = await readDataJson("about.json");
  about.githubUsername = "sayedio";
  about.avatarUrl = "/sayed-portrait.jpg";
  about.stats = [
    { id: "stat-projects", value: "8+", label: "Shipped\nApps", highlight: "neutral" },
    { id: "stat-stack", value: "Next.js", label: "Core\nStack", highlight: "neutral" },
    { id: "stat-building", value: "Spectra", label: "Recent\nBuild", highlight: "current" },
  ];

  const journey = {
    pill: "Journey",
    heading: "My Journey",
    tabs: [
      {
        id: "experience",
        label: "Experience",
        order: 1,
        entries: [
          {
            id: "exp-1",
            title: "Full Stack & AI/ML Developer",
            organization: "Independent & Open Source",
            period: "2023 - Present",
            isCurrent: true,
            bullets: [
              "Built and deployed full-stack Next.js, TypeScript, and PostgreSQL apps including Spectra, AinPath, and Crux.",
              "Published RuleKitX on NPM as a lightweight TypeScript CLI for engineering governance.",
            ],
            order: 1,
          },
          {
            id: "exp-2",
            title: "MERN Stack Developer",
            organization: "Product & Freelance Projects",
            period: "2021 - 2023",
            bullets: [
              "Developed ArcLane, Spare A Bite, and Flatify with React, Node.js, Express, MongoDB, and Stripe.",
              "Implemented role-based access control, JWT authentication, and responsive Tailwind interfaces.",
            ],
            order: 2,
          },
        ],
      },
      {
        id: "education",
        label: "Education",
        order: 2,
        entries: [
          {
            id: "edu-1",
            title: "B.Sc. in Computer Science & Engineering (CSE)",
            organization: "Undergraduate Program",
            period: "2022 - Present",
            isCurrent: true,
            description: "Focusing on software engineering, data structures, databases, and applied machine learning.",
            order: 1,
          },
          {
            id: "edu-2",
            title: "Higher Secondary Certificate (HSC) - Science",
            organization: "Science Track",
            period: "2020 - 2022",
            description: "Completed higher secondary studies with focus on mathematics and physics before starting CSE.",
            order: 2,
          },
        ],
      },
    ],
  };

  const contact = {
    pill: "Contact",
    heading: "Contact me.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your Name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project or role...",
      submitLabel: "Send",
      submitIcon: "FiSend",
      maxChars: 500,
      successMessage: "Message sent! I will reply soon.",
    },
    statusCard: {
      label: "Status",
      value: "Available for work",
      sub: "2026 · Open to full-stack & AI roles",
      isAvailable: true,
      number: "01",
    },
    responseCard: {
      label: "Direct Contact",
      value: "Within 24 hours",
      number: "02",
      socials: [
        { id: "cs-github", socialId: "github", href: "https://github.com/sayedio", icon: "FiGithub", style: "github" },
        { id: "cs-linkedin", socialId: "linkedin", href: "https://linkedin.com/in/SayedSheikh", icon: "FiLinkedin", style: "linkedin" },
        { id: "cs-twitter", socialId: "twitter", href: "https://twitter.com/SayedSheikh", icon: "FiTwitter", style: "twitter" },
        { id: "cs-facebook", socialId: "facebook", href: "https://facebook.com/SayedSheikh", icon: "FiFacebook", style: "facebook" },
      ],
    },
    contactInfo: {
      email: "sayedsheikh9@gmail.com",
      phone: "+880 1700-000000",
      location: "Bangladesh · Remote Worldwide",
    },
  };

  const projects = {
    pill: "Work",
    heading: "Things I've built",
    headingAccent: "with intent.",
    archive: {
      counter: "08",
      title: "Explore all shipped projects",
      description: "Full case studies, live deployments, client repositories, challenges faced, and roadmaps.",
      cta: "View Archive",
      href: "/archive",
    },
    projects: PROJECTS,
  };

  const blog = {
    pill: "Blog",
    heading: "Writing & Notes",
    posts: [
      {
        id: "building-spectra-bilingual-aq10",
        slug: "building-spectra-bilingual-aq10",
        title: "Why I Built Spectra for Parents in Bangladesh",
        excerpt: "Designing a calm, bilingual English and Bangla AQ-10 screening helper that explains confusing questions without steering answers.",
        date: "14.12.2026",
        readMinutes: 4,
        featured: true,
        isNew: true,
        order: 1,
        tags: ["Next.js", "Healthcare", "Bilingual"],
        cover: {
          type: "logo",
          icon: "HiOutlineSparkles",
          label: "SPECTRA // 2026",
          subtitle: "BILINGUAL AQ-10 SUPPORT",
        },
        body: [
          {
            type: "paragraph",
            text: "When parents first look into developmental screening for their child, most online forms feel cold and clinical. Many tools are only in English, and even simple phrasing can feel confusing when you are already worried.",
          },
          {
            type: "heading",
            level: 2,
            text: "Keeping every screen calm and clear",
          },
          {
            type: "paragraph",
            text: "While building Spectra, I decided to show only one question at a time across five everyday domains. Parents can switch between English and Bangla at any moment, and if a phrase feels unclear, the built-in helper explains the word in plain language without suggesting which option to pick.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Important boundary",
            text: "Spectra is a screening support tool, not a medical diagnosis. The final report is formatted specifically so parents can print it and discuss it with a qualified child specialist.",
          },
          {
            type: "paragraph",
            text: "Seeing how much calmer a single-question flow feels compared to a crowded 10-row form taught me that good UI is mostly about removing unnecessary pressure.",
          },
        ],
      },
      {
        id: "lessons-from-ainpath-ocr-pdfs",
        slug: "lessons-from-ainpath-ocr-pdfs",
        title: "What AinPath Taught Me About Bilingual PDFs and OCR",
        excerpt: "Handling mixed Bangla and English screenshots, Tesseract OCR, and generating clean multi-page PDF reports in Next.js.",
        date: "02.12.2026",
        readMinutes: 5,
        featured: true,
        isNew: false,
        order: 2,
        tags: ["PostgreSQL", "OCR", "Next.js"],
        cover: {
          type: "logo",
          icon: "HiOutlineDocumentText",
          label: "AINPATH // 2026",
          subtitle: "OCR & PDF PIPELINE",
        },
        body: [
          {
            type: "paragraph",
            text: "Online shopping disputes usually live inside messy screenshots, chat threads, and PDF invoices. In AinPath, users needed a way to turn those scattered files into an organized timeline and a printable complaint packet.",
          },
          {
            type: "heading",
            level: 2,
            text: "Making OCR and storage predictable",
          },
          {
            type: "paragraph",
            text: "Combining unpdf for digital documents with Tesseract.js for screenshots worked well, as long as we let the user review and confirm every extracted date and amount before locking the timeline. Never blindly trust raw OCR output.",
          },
          {
            type: "paragraph",
            text: "On the backend, pairing Neon PostgreSQL for production with a clean repository interface made testing and deployment straightforward without changing application logic.",
          },
        ],
      },
      {
        id: "shipping-rulekitx-on-npm",
        slug: "shipping-rulekitx-on-npm",
        title: "Lessons From Shipping RuleKitX as an NPM Package",
        excerpt: "Keeping a TypeScript CLI fast, predictable, and easy to adopt across different editors.",
        date: "18.11.2026",
        readMinutes: 3,
        featured: true,
        isNew: false,
        order: 3,
        tags: ["TypeScript", "CLI", "Open Source"],
        cover: {
          type: "logo",
          icon: "HiOutlineCommandLine",
          label: "NPM // RULEKITX",
          subtitle: "TYPESCRIPT CLI",
        },
        body: [
          {
            type: "paragraph",
            text: "Publishing a tool that other developers install globally forces you to care about every edge case: Windows vs. macOS paths, existing config files, and clear terminal messages when something is missing.",
          },
          {
            type: "heading",
            level: 2,
            text: "Small defaults beat heavy configuration",
          },
          {
            type: "paragraph",
            text: "The best improvement I made to RuleKitX was automatic stack detection so a single command scaffolds only what a project actually uses instead of dumping dozens of unused files.",
          },
        ],
      },
      {
        id: "from-html-2020-to-fullstack-nextjs",
        slug: "from-html-2020-to-fullstack-nextjs",
        title: "From Static HTML in 2020 to Full-Stack Next.js",
        excerpt: "A short look back at five years of learning web development, building real products, and moving from JSON files to PostgreSQL.",
        date: "04.11.2026",
        readMinutes: 4,
        featured: true,
        isNew: false,
        order: 4,
        tags: ["Personal", "Journey", "Engineering"],
        cover: {
          type: "logo",
          icon: "HiOutlineCodeBracket",
          label: "2020 - 2026",
          subtitle: "MY CODING JOURNEY",
        },
        body: [
          {
            type: "paragraph",
            text: "I wrote my first web page in 2020 using plain HTML, CSS, and a bit of JavaScript. Back then, just getting a button to update text on the screen felt exciting.",
          },
          {
            type: "heading",
            level: 2,
            text: "What changed how I build",
          },
          {
            type: "paragraph",
            text: "Moving into React, Node.js, MongoDB, and later Next.js with TypeScript and PostgreSQL taught me that clean data modeling matters just as much as nice animations. When your database schema and API contracts are solid, the UI becomes much easier to refine.",
          },
          {
            type: "paragraph",
            text: "Outside of coding, I still spend time sketching, playing football, and studying minimal product layouts, which always brings fresh perspective back into my engineering work.",
          },
        ],
      },
    ],
  };

  const domains = {
    site,
    social,
    header,
    hero,
    "side-nav": sideNav,
    journey,
    projects,
    about,
    "tech-stack": techStack,
    blog,
    contact,
    footer,
  };

  for (const [key, value] of Object.entries(domains)) {
    await pool.query(
      `INSERT INTO portfolio_domains (domain_key, data, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (domain_key)
       DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
      [key, JSON.stringify(value)],
    );
    console.log("Seeded domain:", key);
  }

  const adminEmail = process.env.ADMIN_EMAIL || "sayedsheikh9@gmail.com";
  const adminPassword = process.env.ADMIN_INIT_PASSWORD;

  if (adminPassword) {
    await pool.query(
      `INSERT INTO admin_users (email, password_hash)
       VALUES ($1, $2)
       ON CONFLICT (email)
       DO UPDATE SET password_hash = EXCLUDED.password_hash`,
      [adminEmail, hashPassword(adminPassword)],
    );
    console.log("Seeded admin user:", adminEmail);
  } else {
    console.log("ADMIN_INIT_PASSWORD not set; leaving admin_users untouched.");
  }

  await pool.query(
    `INSERT INTO dashboard_activity (kind, domain, message)
     VALUES ($1, $2, $3)`,
    ["save", "site", "Initialized Neon PostgreSQL database with portfolio data"],
  );

  await pool.end();
  console.log("ALL_SEEDED_OK");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
