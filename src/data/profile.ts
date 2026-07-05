// This file is the single source of truth for the site's content. Components
// under src/components/ are pure presentation — they render whatever is
// exported here. To make this your own: replace the values below, section by
// section. Array-typed sections (testimonials, reading, projects, skills,
// experience, education, certifications) render one card per entry, and a
// section is skipped entirely when its array is empty — see the comments
// above `testimonials` and `reading` for an example.

// ─── Personal ────────────────────────────────────────────────────────────────

export const personal = {
  name: "Pranay Modukuru",
  email: "pranaymns@gmail.com",
  location: "Nuremberg",
  coordinates: "49.45°N 11.08°E",
  title: "Senior AI Engineer",
  tagline: "Senior AI Engineer — Nuremberg",
};


// ─── Hero ─────────────────────────────────────────────────────────────────────

export const hero = {
  headlineSuffix: "built to ship.",
  lede: `I'm <strong>Pranay</strong> — I design agent systems, orchestration, and the platforms that carry them from prototype into production. After hours, I shoot cinematic travel film and play sports.`,
  cyclingWords: ["Agentic AI", "RAG Systems", "MLOPs & LLMs", "AI Platforms"],
  ctas: [
    { label: "View work", href: "#experience", variant: "primary" },
    { label: "Get in touch", href: `mailto:${personal.email}`, variant: "ghost" },
  ],
};

// ─── Page Metadata ────────────────────────────────────────────────────────────

export const meta = {
  title: "Pranay — Senior AI Engineer",
  description:
    "Senior AI engineer building agentic systems, orchestration, and the platforms that carry them into production. Based in Nuremberg, Germany.",
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const heroNav = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "CV", href: "/cv" },
];

export const sideNav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills & Stack" },
  { id: "hobbies", label: "After Hours" },
  { id: "contact", label: "Contact" },
];


// ─── Section Meta ─────────────────────────────────────────────────────────────

export const sectionMeta = {
  experience: {
    eyebrow: "Experience",
    title: "Building production AI, <em>end-to-end.</em>",
  },
  projects: {
    eyebrow: "Projects",
    title: "Projects <em>Showcase</em>",
  },
  education: {
    eyebrow: "Education",
    title: "First principles, <em>first.</em>",
  },
  skills: {
    eyebrow: "Skills & Stack",
    title: "How I actually <em>build things.</em>",
  },
  hobbies: {
    eyebrow: "After Hours",
    title: "Frames, Courts, <em>&amp; Creases.</em>",
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "In <em>their words.</em>",
  },
  reading: {
    eyebrow: "Influences",
    title: "Ideas that <em>stuck.</em>",
  },
  contact: {
    eyebrow: "Contact",
  },
};

// ─── Proof Points ─────────────────────────────────────────────────────────────
// Big verifiable numbers, rendered as a compact strip inside the hero.
// Keep these personal achievements, not company outcomes.

export const proofPoints = [
  { value: "6+", label: "Years shipping production AI" },
  { value: "3", label: "Patents in industrial AI" },
  { value: "1st", label: "AI hackathon, Fraunhofer IOSB-INA" },
  { value: "2+ yrs", label: "Mentoring DS & ML, TechLabs" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
// Section renders only when this array is non-empty. Ask colleagues for 2–3
// sentences; keep name + role + relationship so quotes carry weight.

export const testimonials: {
  quote: string;
  name: string;
  role: string;
  relation?: string;
}[] = [
  // {
  //   quote: "Two or three specific sentences about working with Pranay.",
  //   name: "Full Name",
  //   role: "Title, Company",
  //   relation: "Worked together at DB Systel",
  // },
];

// ─── Reading / Influences ─────────────────────────────────────────────────────
// Section renders only when this array is non-empty. One-line personal notes
// matter more than the titles themselves.

export const reading: {
  title: string;
  author: string;
  note: string;
  type: "book" | "paper" | "article" | "blog";
  href?: string;
}[] = [
  // {
  //   title: "Title",
  //   author: "Author",
  //   note: "Why it stuck with you, in one line.",
  //   type: "paper",
  //   href: "https://…",
  // },
];

// ─── Social Profiles ──────────────────────────────────────────────────────────

export const social = [
  {
    platform: "LinkedIn",
    handle: "pranaymodukuru",
    href: "https://www.linkedin.com/in/pranaymodukuru/",
    note: "Professional updates, career moves, and industry thoughts.",
    icon: `<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
  },
  {
    platform: "X / Twitter",
    handle: "@pranaymodukuru",
    href: "https://x.com/pranaymodukuru",
    note: "AI thoughts, builds in progress, occasional hot takes.",
    icon: `<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>`,
  },
  {
    platform: "GitHub",
    handle: "pranaymodukuru",
    href: "https://github.com/pranaymodukuru",
    note: "Open-source work, experiments, and side projects.",
    icon: `<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.745 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>`,
  },
  {
    platform: "Instagram",
    handle: "@pranay.studios",
    href: "https://www.instagram.com/pranay.studios/",
    note: "Cinematic travel film — 24fps, blue hour, wrong turns.",
    icon: `<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>`,
  },
];

// ─── About ────────────────────────────────────────────────────────────────────

export const about = {
  heroAccent: "6+ years building production AI,",
  heroPlain: "end-to-end.",
  midPlain: "From novel research to enterprise platforms.",
  midAccent: "Wherever models meet reality.",
  detail:
    "At DB Systel I build agentic-RAG for Deutsche Bahn's GenAI platform. Before that, at Tvarit GmbH I co-authored 3 patents in industrial AI that shipped into real manufacturing plants.",
  closePlain: ["Lifelong Learner."],
  // closeAccent: "Ready for what's next.",
  ctas: [
    { label: "My Experience", href: "#experience", variant: "ghost"   },
    { label: "Projects", href: "#projects", variant: "ghost"   },
    { label: "Get in touch", href: "#contact", variant: "ghost"   },
  ],
};

// ─── Experience ───────────────────────────────────────────────────────────────

export const experience = [
  {
    name: "DB Systel GmbH",
    location: "Nürnberg, Germany",
    roles: [
      {
        title: "Senior AI Engineer",
        period: "Sep 2025 – Present",
        summary:
          "Architecture lead for Deutsche Bahn's enterprise RAG platform — owning product strategy, agentic-RAG delivery, and cross-team technical alignment.",
        bullets: [
          "Unified three incompatible RAG endpoints into a single versioned, provider-neutral API contract with full backward compatibility — eliminating per-client integration divergence across Deutsche Bahn teams.",
          "Shipped a production agentic-RAG pipeline (LangGraph, LangChain, FastMCP): query planning, parallel retrieval, reranking, stable citations, and configurable reasoning effort — with multi-provider LLM support behind a factory abstraction.",
          "Authored foundational ADRs on multi-tenant access control, billing, and enterprise MCP integration; drove adopted architecture decisions across three consuming platforms without formal mandate.",
          "Own product strategy and roadmap for the platform — initiated the Agentic AI product direction and the Data Access Layer vision, aligning engineering and business stakeholders across teams.",
          "Built enterprise MCP tools for chat, knowledge-base configuration, and retrieval, supporting machine-to-machine and on-behalf-of auth flows.",
        ],
      },
      {
        title: "AI Engineer",
        period: "Mar 2025 – Aug 2025",
        summary:
          "Built DB's API-first RAG-as-a-Service platform on Azure — retrieval, multi-tenant security, and the API gateway layer.",
        bullets: [
          "Built an API-first RAG-as-a-Service platform (Azure AI Search hybrid + semantic retrieval, Document Intelligence) adopted across multiple Deutsche Bahn business units.",
          "Engineered a multi-provider LLM abstraction layer via a dynamic factory pattern, enabling model swaps without changing downstream pipeline stages.",
          "Designed the multi-tenant security architecture — auth-claim validation, session guardrails, and multi-layer deletion protection — guaranteeing complete data isolation across tenants.",
          "Authored OpenAPI specifications and maintained Azure APIM gateway policies (token validation, OBO handling, subscription keys) across dev, integration, and production.",
        ],
      },
      {
        title: "Machine Learning Engineer",
        period: "Sep 2022 – Feb 2025",
        summary:
          "Owned the MLOps backbone — CI/CD, Kubernetes, and ML pipelines that cut developer onboarding from days to hours.",
        bullets: [
          "Automated versioning and multi-environment deployments with GitLab CI, FluxCD, and Helm, eliminating manual release overhead.",
          "Provisioned scalable AWS EKS clusters and storage with AWS CDK, delivering identical, production-ready environments.",
          "Orchestrated automated ML training and evaluation pipelines with Prefect and MLflow, improving experiment tracking and collaboration.",
          "Standardized Docker images and DevSpace templates, reducing developer onboarding from days to hours.",
          "Designed and ran technical training workshops to upskill the team on newly adopted infrastructure and workflows.",
        ],
      },
    ],
  },
  {
    name: "Tvarit GmbH",
    location: "Frankfurt am Main, Germany",
    roles: [
      {
        title: "Senior AI Researcher",
        period: "Jan 2022 – Aug 2022",
        summary:
          "Invented a patented time-series domain-adaptation algorithm; supervised a team of three researchers.",
        bullets: [
          "Developed a novel time-series domain adaptation algorithm to scale predictive models across machines — securing US Patent No. US12032929B2.",
          "Designed automated root-cause and prescriptive-analysis AI features with product teams and domain experts.",
          "Supervised three AI researchers and an intern building scalable data processing algorithms for plant-wide AI rollouts across two manufacturing facilities.",
        ],
        patents: [
          {
            label: "US Patent · US12032929B2 · Granted Jul. 2024",
            title:
              "System and Method for Cross Domain Generalization for Industrial Artificial Intelligence Applications",
            description:
              "Adversarial encoder-decoder architecture enabling predictive models to transfer across machines at a fraction of the data and compute cost. Enables quality prediction on new machines without retraining from scratch.",
            href: "https://patents.google.com/patent/US12032929B2",
          },
          {
            label: "EP Patent · EP4254087B1 · Granted Mar. 2026",
            title:
              "System and Method for Recommending a Recipe in a Manufacturing Process",
            description:
              "Physics-AI hybrid system: physics-based simulation generates synthetic training data; ML model optimizes manufacturing recipes under real environmental and machine-state variability.",
            href: "https://patents.google.com/patent/EP4254087B1",
          },
          {
            label: "EP Patent · EP4300229A2 · Application Pending",
            title:
              "System and Method for Determining Defect Regions of Products in a Manufacturing Process",
            description:
              "Geometry-aware ML: integrates 3D CAD mesh features with process sensor data to predict spatial defect locations in manufactured parts.",
            href: "https://patents.google.com/patent/EP4300229A2",
          },
        ],
      },
      {
        title: "AI Researcher",
        period: "Sep 2020 – Dec 2021",
        summary:
          "Shipped predictive models into live manufacturing plants — 50% scrap reduction for a wheel manufacturer.",
        bullets: [
          "Deployed a predictive model prescribing optimal casting parameters for a wheel manufacturer — reducing scrap by 50% and saving €144k annually.",
          "Developed an automated time-series framework standardizing data integration and feature engineering, cutting deployment timelines from 50 to 30 days.",
          "Built proofs-of-concept for 5+ predictive maintenance and quality-optimization use cases, driving AI adoption for manufacturing clients.",
        ],
      },
    ],
  },
  {
    name: "Fachhochschule Südwestfalen",
    location: "Soest, Germany",
    roles: [
      {
        title: "Research Assistant — Machine Learning",
        period: "Feb 2019 – Aug 2020",
        summary:
          "Deep learning research on multivariate sensor data; novel regularization against catastrophic forgetting.",
        bullets: [
          "Developed deep learning algorithms and feature pipelines for multivariate sensor data, optimizing computer vision and predictive maintenance systems.",
          "Developed a novel regularization technique and multi-headed neural network, reducing catastrophic forgetting from 6.5% to 1.0% on sequential classification tasks.",
        ],
      },
    ],
  },
];

// ─── Certifications ───────────────────────────────────────────────────────────

// `featured: true` entries render immediately; the rest sit behind an expander.

export const certifications = [
  { name: "Claude Code in Action", issuer: "Anthropic Education", date: "Jun 2026", href: "https://verify.skilljar.com/c/9y4d5dr5yqtg", featured: true },
  { name: "Advanced Machine Learning and Signal Processing", issuer: "IBM", date: "Jul 2020", href: "https://www.coursera.org/account/accomplishments/verify/YXBECRMNPEY9", featured: true },
  { name: "Fundamentals of Scalable Data Science", issuer: "IBM", date: "Jun 2020", href: "https://www.coursera.org/account/accomplishments/records/4QZFALCA77QK" },
  { name: "Machine Learning Engineer Nanodegree", issuer: "Udacity", date: "Apr 2020", href: "https://confirm.udacity.com/M5DRDCE", featured: true },
  { name: "Deep Learning Specialization", issuer: "Coursera", date: "Mar 2020", href: "https://www.coursera.org/account/accomplishments/specialization/UUT8DD3CJ6WF", featured: true },
  { name: "Machine Learning and AI Foundations: Predictive Modeling Strategy at Scale", issuer: "LinkedIn", date: "Jan 2020", href: "https://www.linkedin.com/learning/certificates/96e2ca7d64004a42c11225a3a2394b76c057cb2a8e40ee16e7ac6c196d2e6f57/" },
  { name: "Machine Learning Scientist with Python", issuer: "DataCamp", date: "Jan 2020", href: "https://www.datacamp.com/statement-of-accomplishment/track/282ed51d73e9bc2197e479295db7907ce9a4e5d2" },
  { name: "Complete Python Developer in 2020: Zero to Mastery", issuer: "Udemy", date: "Dec 2019", href: "https://www.udemy.com/certificate/UC-IKIRFUIU/" },
  { name: "Data Scientist with Python", issuer: "DataCamp", date: "Oct 2019", href: "https://www.datacamp.com/statement-of-accomplishment/track/64027863dc21e99c2b4ffff55187b7edb46e9d77" },
  { name: "Data Analyst with Python", issuer: "DataCamp", date: "Sep 2019", href: "https://www.datacamp.com/statement-of-accomplishment/track/49760cde9dcda5e6a0592b2c39d19608b0ac5eb2" },
  { name: "Python Programmer", issuer: "DataCamp", date: "Jul 2019", href: "https://www.datacamp.com/statement-of-accomplishment/track/43651fa37c30073f7658b072cf00b07afe38673e" },
];

// ─── Education ────────────────────────────────────────────────────────────────

export const education = [
  {
    type: "M.Sc.",
    degree: "Systems Engineering and Engineering Management",
    school: "Fachhochschule Südwestfalen",
    location: "Soest, Germany",
    period: "Apr 2018 – Jun 2020",
    grade: "1.6",
    focus: "Machine Learning · Deep Learning · Signal Processing · Advanced Control Systems",
  },
  {
    type: "B.Tech.",
    degree: "Electrical and Electronics Engineering",
    school: "Jawaharlal Nehru Technological University",
    location: "Hyderabad, India",
    period: "Sep 2013 – Apr 2017",
    grade: "1.6",
    focus: null,
  },
];

export const awards = [
  "Winner — Anomaly Detection Hackathon, AI Challenge Days 2020, Fraunhofer IOSB-INA",
  "Mentor — Data Science & ML, TechLabs Düsseldorf (May 2021 – Apr 2023)",
];

// ─── Skills ───────────────────────────────────────────────────────────────────

export const skills = [
  {
    category: "Agentic & GenAI",
    items: ["LangGraph", "FastMCP", "LangChain", "Multi-Agent Systems", "RAG & Agentic-RAG", "Eval & Monitoring"],
  },
  {
    category: "LLM APIs & Services",
    items: ["OpenAI API", "Claude / Anthropic SDK", "Azure AI Foundry", "Azure AI Search", "Azure Doc Intelligence"],
  },
  {
    category: "Languages",
    items: ["Python", "TypeScript", "SQL", "Shell", "C"],
  },
  {
    category: "Frameworks",
    items: ["FastAPI", "PyTorch", "TensorFlow", "Keras", "scikit-learn", "Ray", "Pandas", "NumPy"],
  },
  {
    category: "Cloud",
    items: ["Azure (Cosmos DB, Functions)", "AWS (EKS, S3, SageMaker)", "Docker", "Kubernetes", "DevSpace"],
  },
  {
    category: "MLOps & Data",
    items: ["MLflow", "DVC", "Prefect", "PySpark"],
  },
  {
    category: "CI/CD & Infra",
    items: ["GitLab CI", "FluxCD", "AWS CDK", "Helm", "Bicep"],
  },
  {
    category: "ML Domains",
    items: ["Large Language Models", "Time-Series Forecasting", "Computer Vision", "Deep Learning", "Domain Adaptation"],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

// status: "Live" | "Building" | "Archived" — rendered as a tag on the card.
// To add a project, copy the pf-ops entry shape below; `link` is optional.

export const projects = [
  {
    eyebrow: "Personal Project · Sports Tech",
    title: "Cricket S&C Dashboard",
    subtitle: "snc-dashboard",
    description:
      "Workload & readiness tracking for a T20 cricket squad — ACWR, bowling load, and RPE, with Telegram check-in reminders.",
    impact: [
      { label: "ACWR + readiness tracking" },
      { label: "Telegram bot check-ins" },
      { label: "Live with a full squad" },
    ],
    stack: ["Python", "FastAPI", "Streamlit", "SQLite", "Telegram Bot", "Railway"],
    link: "https://github.com/pranaymodukuru/snc-dashboard",
  },
  {
    eyebrow: "Personal Project · Open Source",
    title: "School Timetable Auto-Scheduler",
    subtitle: "GVP-MLBT-Scheduler",
    description:
      "Constraint-based school timetable generator that runs entirely in the browser — no framework, no backend, no build step.",
    impact: [
      { label: "Constraint-based scheduling" },
      { label: "Zero backend, zero build" },
      { label: "3 timetable views" },
    ],
    stack: ["JavaScript", "ES6 Modules", "HTML", "CSS"],
    link: "https://github.com/pranaymodukuru/GVP-MLBT-Scheduler",
  },
  {
    eyebrow: "Personal Project · Open Source",
    title: "Agentic Finance Pipeline",
    subtitle: "pf-ops",
    description:
      "An LLM extracts transactions straight from raw bank PDFs — no OCR, no per-bank parsers — feeding a browser-only React dashboard.",
    impact: [
      { label: "3 banks, zero parsers" },
      { label: "SHA256 idempotency" },
      { label: "Browser-only dashboard" },
    ],
    stack: ["Python", "LLM", "React", "TypeScript"],
    link: "https://github.com/pranaymodukuru/pf-ops",
  },
];

// ─── Hobbies ─────────────────────────────────────────────────────────────────

export const hobbies = {
  bio: "Same obsessive eye for craft — different medium. I shoot travel film at 24fps, chasing the blue hour from Nuremberg to wherever the light is interesting.",
  instagramHandle: "@pranay.studios",
  instagramHref: "https://www.instagram.com/pranay.studios/",
  instagramWidgetId: "jBwayac0Tij2GEksNgds",
  sports: [
    {
      name: "Cricket",
      emoji: "🏏",
      role: "All-rounder",
      description:
        "Playing club cricket in Germany — batting middle order, keeping wickets, bowling medium pace. The sport that followed me across continents.",
    },
    {
      name: "Badminton",
      emoji: "🏸",
      role: "Singles & doubles",
      description:
        "Weekly court sessions chasing drop shots and smashes. Fast-twitch reflexes, strategic patience.",
    },
  ],
};


// ─── Contact ─────────────────────────────────────────────────────────────────

export const contact = {
  headline: "Let's build something<br /><em>worth shipping.</em>",
  lede: "Open to senior AI engineering roles, consulting, and interesting collaborations. Drop me a line — I get back within a day.",
};
