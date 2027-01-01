export type Locale = "en" | "fr";

export interface Project {
  id: string;
  title: string;
  category: "all" | "fullstack" | "systems" | "data" | "iot";
  summary: string;
  description: string;
  tags: string[];
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  image?: string;
  highlights: string[];
  challenge?: string;
  problem?: string;
  result?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; icon?: string }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  skills: string[];
  type: "work" | "education";
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  skills: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    handle: string;
    role: string;
    statusBadge: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    bio: string;
    resumeUrl: string;
    avatar: string;
    statusActivity: string;
    languages: string;
    motto: string;
  };
  stats: { label: string; value: string; sub?: string }[];
  skillCategories: SkillCategory[];
  projects: Project[];
  timeline: TimelineItem[];
  certifications: Certification[];
  ui: {
    nav: {
      about: string;
      projects: string;
      skills: string;
      certifications: string;
      timeline: string;
      contact: string;
      connect: string;
    };
    hero: {
      exploreProjects: string;
      downloadCv: string;
      getInTouch: string;
      followMe: string;
      codeFocus: string;
      codeMission: string;
      headlinePrefix: string;
      headlineAccent: string;
      badgeDistributed: string;
      badgeML: string;
      badgeFullstack: string;
      runCliBtn: string;
      liveClockCity: string;
    };
    projects: {
      tag: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      filterAll: string;
      filterData: string;
      filterSystems: string;
      filterFullstack: string;
      featuredBadge: string;
      caseStudyBtn: string;
      liveDemoBtn: string;
      sourceCodeBtn: string;
      keyHighlights: string;
      techArchitecture: string;
      challengeTitle: string;
      problemTitle: string;
      resultTitle: string;
      moreTitle: string;
      moreSubtitle: string;
    };
    skills: {
      tag: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      coreCount: string;
    };
    certifications: {
      tag: string;
      title: string;
      titleAccent: string;
      subtitle: string;
    };
    timeline: {
      tag: string;
      title: string;
      titleAccent: string;
      subtitle: string;
    };
    contact: {
      tag: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      directContactTitle: string;
      directContactDesc: string;
      viewRepos: string;
      connectLinkedin: string;
      copyBtn: string;
      copiedBtn: string;
      sendMessageTitle: string;
      sendMessageDesc: string;
      nameLabel: string;
      emailLabel: string;
      messageLabel: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      submittedBtn: string;
    };
    terminal: {
      welcomeTitle: string;
      welcomeSubtitle: string;
      commandsTitle: string;
      cmdAbout: string;
      cmdEnsam: string;
      cmdSkills: string;
      cmdProjects: string;
      cmdHadoop: string;
      cmdContact: string;
      cmdClear: string;
      cmdExit: string;
      matrixTitle: string;
      featuredTitle: string;
      cmdNotFound: string;
      inputPlaceholder: string;
      ensamSpecialization: string;
    };
    footer: {
      rights: string;
      tagline: string;
      backToTop: string;
      serviceStatus: string;
    };
  };
}

export const portfolioData: Record<Locale, PortfolioData> = {
  en: {
    personal: {
      name: "Amine Bouaouda",
      handle: "@aminebouaouda02",
      role: "Data Science, Data Engineering & AI | Final-year Master's in Big Data & IoT @ ENSAM Casablanca",
      statusBadge: "PFE Data/IA Feb 2027, Casablanca • 6-month internship • Master's @ ENSAM Casablanca",
      location: "Casablanca, Morocco",
      email: "aminebouaouda4@gmail.com",
      github: "https://github.com/aminebouaouda02",
      linkedin: "https://www.linkedin.com/in/amine-bouaouda",
      bio: "Master's student in Big Data & Internet of Things (BDIoT) at ENSAM Casablanca, focused on Data Engineering and applied AI. I build end-to-end systems: real-time Big Data pipelines (Kafka, Spark, Hadoop), machine-learning models (Transformers, NLP), and deployed LLM systems — an autonomous Text-to-SQL agent, an internship observatory running on Microsoft Azure, and a legal RAG assistant over the Moroccan Labor Code — always tested, documented, and shipped in small verified steps.",
      resumeUrl: "/cv-amine-bouaouda.pdf",
      avatar: "/avatar.jpg",
      statusActivity: "Final-year Master's student in Big Data & IoT — open to PFE internships from February 2027",
      languages: "Arabic (native) · French (fluent) · English: B2 (EnglishScore) / EF SET B1, Reading C2",
      motto: "Simplicity in design, resilience at distributed scale.",
    },


    stats: [
      { value: "ENSAM", label: "Master BDIoT", sub: "Top engineering school in Morocco" },
      { value: "63,257", label: "Arabic Reviews Classified", sub: "LABR — AraBERT vs MARBERTv2" },
      { value: "PFE", label: "Enterprise Software", sub: "Flutter & Laravel shipped for GM-Soft" },
      { value: "1,325", label: "Internship Offers Indexed", sub: "PFE Radar — live on Microsoft Azure" },
    ],

    skillCategories: [
      {
        title: "Big Data & Data Engineering",
        iconName: "Database",
        skills: [
          { name: "Hadoop (HDFS, YARN)" },
          { name: "Apache Spark & Kafka" },
          { name: "NoSQL & PostgreSQL / MySQL" },
          { name: "Data Ingestion & Pipelines" },
          { name: "Distributed Storage & Analytics" },
          { name: "Power BI" },
        ],
      },
      {
        title: "AI & Machine Learning",
        iconName: "Terminal",
        skills: [
          { name: "Python (Data Analysis & ML)" },
          { name: "RAG & LLM Applications (Groq, Pinecone)" },
          { name: "Agentic AI & LLM Agents (Text-to-SQL, RAG)" },
          { name: "Transformers & NLP (Hugging Face)" },
          { name: "scikit-learn & Model Evaluation" },
          { name: "Model Integration & APIs" },
        ],
      },
      {
        title: "Core Languages & Frameworks",
        iconName: "Layout",
        skills: [
          { name: "Java & Spring Boot" },
          { name: "Flutter & Dart" },
          { name: "PHP & Laravel" },
          { name: "C & C++" },
          { name: "JavaScript & HTML/CSS" },
        ],
      },
      {
        title: "Infrastructure & Cloud",
        iconName: "Server",
        skills: [
          { name: "Docker Containerization" },
          { name: "Linux & Shell Scripting" },
          { name: "Git & GitHub CI/CD" },
          { name: "Microsoft Azure — Real Deployment (VM, AI Search, Functions, Key Vault, Monitor)" },
          { name: "AWS Cloud Fundamentals" },
        ],
      },
    ],

    projects: [
      {
        id: "text2sql-data-agent",
        title: "Text-to-SQL AI Agent — Agentic AI",
        category: "data",
        featured: true,
        summary: "Autonomous agent that turns natural-language questions into SQL: it validates the query (SELECT-only), executes it read-only on PostgreSQL, corrects itself on error, and picks the right chart — 96% execution accuracy on a 25-question evaluation set.",
        description:
          "An agentic Text-to-SQL analyst. Asked a question in plain language, the agent reads the database schema, generates SQL, passes it through a safety guard (single statement, SELECT-only, table whitelist), executes it against PostgreSQL opened read-only, and — if the database returns an error — feeds the error back and retries, up to 3 attempts. Results come back as a table plus a Plotly chart chosen from the result shape (line, bar or pie). Measured honestly: 96% execution accuracy on a 25-question evaluation set, 46 automated tests, deployed live as a Streamlit app backed by a FastAPI API.",
        tags: ["Python", "Groq (Qwen)", "FastAPI", "Streamlit", "PostgreSQL", "Plotly"],
        demoUrl: "http://130.110.246.177:8000",
        githubUrl: "https://github.com/aminebouaouda02/text2sql-data-agent",
        image: "/projects/text2sql-agent.png",
        highlights: [
          "Agentic loop: schema-aware generation, validation, execution, self-correction (max 3 attempts)",
          "Safety by design: SELECT-only guard, read-only database role, statement timeout",
          "96% execution accuracy measured on a 25-question evaluation set",
          "46 automated tests; deployed live on PostgreSQL",
        ],
        problem: "Business users need answers from data without writing SQL, but an LLM must never be trusted to run arbitrary queries.",
        result: "24/25 evaluation questions correct (96%); 46 automated tests; SELECT-only, read-only execution.",
        challenge:
          "Making an LLM touch a database safely: the model proposes, but a deterministic guard and a read-only role decide — and the one remaining evaluation failure is a tie-ordering artifact, documented rather than hidden.",
      },
      {
        id: "pfe-radar",
        title: "PFE Radar — Internship Observatory (Microsoft Azure)",
        category: "data",
        featured: true,
        summary: "A live observatory of Moroccan internship offers: automated daily collection from public sources, keyword-based skill extraction and a searchable dashboard — 1,325 offers, deployed on Microsoft Azure.",
        description:
          "PFE Radar collects public internship offers in Morocco on its own — no manual input — extracts the skills each offer asks for with a keyword engine (59 canonical skills), and serves them through a FastAPI API and dashboard. It runs on Microsoft Azure: a virtual machine hosts the app and PostgreSQL, Azure AI Search powers relevance search with a silent SQL fallback, an Azure Function triggers the daily maintenance chain, backups land in Blob Storage, secrets live in Key Vault behind a managed identity, and Azure Monitor watches availability. 1,325 offers in production, 100 automated tests.",
        tags: ["Python", "FastAPI", "PostgreSQL", "Microsoft Azure"],
        demoUrl: "http://68.210.144.14:8000",
        githubUrl: "https://github.com/aminebouaouda02/azure_pfe_RADAR",
        image: "/projects/pfe-radar.png",
        highlights: [
          "1,325 real offers collected automatically from public sources",
          "Daily chain on Azure: collection, search sync, blob backup, plus monitoring alerts",
          "Azure AI Search with silent SQL fallback; secrets resolved from Key Vault via managed identity",
          "100 automated tests, green locally and on the VM",
        ],
        problem: "Moroccan PFE offers are scattered across public sites, so finding and comparing them manually is slow and incomplete.",
        result: "1,325 offers indexed; automated daily collection on Microsoft Azure; 100 automated tests.",
        challenge:
          "Sources that fight back: one major site blocks every datacenter IP, so the design keeps only fully automated sources that the VM can reach itself — the frozen stock stays, collection continues where it is reliable.",
      },
      {
        id: "legal-rag-assistant",
        title: "Legal RAG Assistant — Moroccan Labor Code",
        category: "data",
        featured: true,
        summary: "RAG assistant over the Moroccan Labor Code (Law 65-99): 578 articles indexed, answers grounded in the text with mandatory article citations, deployed live.",
        description:
          "A question-answering assistant over the full Moroccan Labor Code. The law is chunked by article — each chunk keeps its article number and page — and indexed in ChromaDB. Retrieval was upgraded to multilingual-e5 embeddings with a reranker, and the Groq LLM answers only from the retrieved articles, citing them; a test question on the trial period ranks Article 14 first and cites it. Deployed live as a Streamlit app, with an honest evaluation note: measured on a reference question set, retrieval quality is reported as-is, not dressed up.",
        tags: ["Python", "RAG", "ChromaDB", "Groq", "Streamlit"],
        demoUrl: "http://130.110.246.177:8501",
        githubUrl: "https://github.com/aminebouaouda02/Assistant-Juridique-RAG-Code-du-Travail-Marocain-Loi-65-99-",
        image: "/projects/legal-rag.png",
        highlights: [
          "578 articles of Law 65-99 indexed, chunked by article with source metadata",
          "Upgraded retrieval: multilingual-e5 embeddings + reranker (Article 14 ranked #1 on the trial-period question)",
          "Answers grounded in retrieved articles, with mandatory citations and a strict refusal when the text does not answer",
          "Deployed live (Streamlit), with a fallback to the previous retrieval if the upgraded one fails",
        ],
        problem: "Finding the exact article in the Moroccan Labor Code is slow, and a legal answer without its source article is not trustworthy.",
        result: "578 articles indexed; mandatory citations; Article 14 ranked first on the trial-period test question.",
        challenge:
          "Legal text punishes vague retrieval: chunking had to follow the law's own structure — one chunk per article — so a citation always points at the exact article that answers the question.",
      },
      {
        id: "vlm-balance-sheet-extraction",
        title: "Balance-Sheet Extraction with Vision-Language Models",
        category: "data",
        featured: true,
        summary: "Extracting a Moroccan balance sheet (CGNC format) into structured JSON with vision-language models: two models compared, 80 line items extracted, totals reconciled to a 0.00 DH difference.",
        description:
          "A computer-vision project that reads a scanned Moroccan balance sheet (SAFACAR NORD, CGNC layout) and turns it into structured JSON. Two vision-language models were compared head-to-head on the same document — a Nemotron vision model and Qwen 2.5-VL 7B — and their outputs validated line by line: 80 line items extracted with 100% precision on the evaluated sample, and the extracted totals reconcile exactly with the printed ones (0.00 DH difference). Built during the OpenCV University VLM Bootcamp (Certificate of Excellence, 100%).",
        tags: ["Python", "VLM", "Nemotron", "Qwen-VL", "OpenCV", "JSON"],
        demoUrl: "http://130.110.246.177:8503",
        githubUrl: "https://github.com/aminebouaouda02/Extraction_Bilans_using_VLM",
        image: "/projects/vlm-extraction.svg",
        highlights: [
          "80 line items extracted from a real CGNC balance sheet into structured JSON",
          "100% precision on the evaluated sample; totals reconciled to 0.00 DH",
          "Two VLMs compared on the same document (Nemotron vs Qwen 2.5-VL 7B)",
          "OpenCV University VLM Bootcamp project — Certificate of Excellence (100%)",
        ],
        problem: "Moroccan CGNC balance sheets arrive as scanned grids; manual transcription into structured data is slow and error-prone.",
        result: "80 line items extracted; 100% precision on the evaluated sample; totals reconciled to 0.00 DH.",
        challenge:
          "A balance sheet is a grid, not a paragraph: the model has to keep every figure attached to the right line and column, because a single shifted cell silently breaks the totals — the reconciliation check is what makes the extraction trustworthy.",
      },
      {
        id: "talentscope-maroc",
        title: "TalentScope Maroc — Power BI Dashboard",
        category: "data",
        featured: false,
        summary: "Power BI dashboard over 1,364 real Moroccan PFE internship offers: star schema, DAX measures, and market KPIs — 634 companies, 34 cities, Casablanca at 53.08% of offers.",
        description:
          "A business-intelligence view of the Moroccan PFE internship market, built on 1,364 real offers collected by PFE Radar and prepared in Python (pandas). The Power BI model follows a star schema (fact offers, dimension tables for company, city, sector and skills) with DAX measures for the headline KPIs: offer volume, 634 recruiting companies, 34 cities after cleaning, and Casablanca's 53.08% share. Published in Power BI Service with an overview page of KPI cards and trends — the same approach as HR dashboards (headcount, recruitment, turnover).",
        tags: ["Power BI", "DAX", "Star Schema", "Python", "pandas"],
        githubUrl: "https://github.com/aminebouaouda02/talentscope-maroc",
        image: "https://raw.githubusercontent.com/aminebouaouda02/talentscope-maroc/main/screenshots/vue_ensemble.png",
        highlights: [
          "1,364 real PFE offers modelled in a star schema (Power BI)",
          "DAX measures for KPIs: 634 companies, 34 cities, Casablanca 53.08%",
          "Data prepared and cleaned in Python (pandas) before modelling",
          "Published in Power BI Service with KPI cards and trend views",
        ],
        challenge:
          "Messy real-world labels: city names arrived in 47 variants for 34 real cities, so cleaning and conforming dimensions had to come before any KPI could be trusted.",
      },
      {
        id: "groq-chatbot",
        title: "Groq Chatbot — AI Chatbot with Streaming",
        category: "data",
        featured: false,
        summary: "A Groq-powered AI chatbot with a FastAPI backend and a streaming web UI: dual provider, model picker, thinking mode and PDF/text attachments — deployed live.",
        description:
          "A full chat application built on Groq's fast inference: token-by-token streaming answers, a model picker (Qwen, GPT-OSS and more), a dual-provider design — Groq by default, a free relay as a second provider with automatic one-shot fallback when it limits — a thinking mode with a collapsible reasoning panel, and file attachments (PDF/text up to 8 MB, text extracted server-side) so any model can answer questions about a document. FastAPI backend, stateless, deployed live.",
        tags: ["Python", "FastAPI", "Groq", "LLM", "Streaming"],
        demoUrl: "http://130.110.246.177:8502",
        githubUrl: "https://github.com/aminebouaouda02/groq-chatbot",
        image: "/projects/groq-chatbot.png",
        highlights: [
          "Streaming answers with a multi-model picker (Groq free catalog)",
          "Dual provider with automatic fallback when the relay hits its limits",
          "Thinking mode with a collapsible reasoning panel",
          "PDF/text attachments (8 MB) read by every model; deployed live",
        ],
        challenge:
          "Free tiers have sharp edges — per-day token budgets, consent-gated models, silent image drops: the design routes around each provider's limits instead of pretending they are not there.",
      },
      {
        id: "sellsight-big-data-platform",
        title: "SellSight — Big Data Selling Platform (Team Project)",
        category: "data",
        featured: false,
        summary: "Team-built selling platform with a full Big Data pipeline: Kafka events, Spark analytics, dashboards and recommendations.",
        description:
          "SellSight is a team project that pairs a classic e-commerce platform with a real Big Data architecture. Sales events stream through Apache Kafka into PostgreSQL, are ingested to HDFS with Sqoop, modelled in Hive, and processed with Apache Spark batch jobs that feed dashboards and product recommendations. The application itself runs on a Spring Boot backend and a Next.js frontend.",
        tags: ["Apache Kafka", "Apache Spark", "Hadoop", "HDFS", "Hive", "Sqoop", "Spring Boot", "Next.js", "PostgreSQL"],
        githubUrl: "https://github.com/MohammedElMO/SellSight",
        image: "/projects/sellsight.png",
        highlights: [
          "Real-time sales events streamed with Apache Kafka",
          "Batch analytics in Apache Spark over HDFS and Hive tables",
          "Data ingestion from PostgreSQL to HDFS automated with Sqoop",
          "Dashboards and product recommendations built on the aggregated data",
        ],
        challenge:
          "Connecting the streaming, storage and batch layers so the analytics stay consistent with the transactional data — events, warehouse tables and Spark outputs have to agree.",
      },
      {
        id: "labr-arabic-reviews",
        title: "LABR — Arabic Book Review Classification",
        category: "data",
        featured: false,
        summary: "Fine-tuned Arabic Transformers (AraBERT vs MARBERTv2) predicting 1–5 star ratings for 63,257 Arabic book reviews, scored with ordinal-aware metrics.",
        description:
          "Two-person university project (ENSAM Casablanca) on the LABR dataset: 63,257 Arabic book reviews to classify into their 1–5 star rating — an ordinal problem, where confusing 4 stars with 5 is a smaller error than confusing 1 with 5. Two pre-trained Arabic Transformers are fine-tuned and compared head-to-head: AraBERT, trained on Modern Standard Arabic, and MARBERTv2, trained on dialectal Arabic and social media. Evaluation uses Macro-F1 and Mean Absolute Error to respect the ordering of the classes.",
        tags: ["PyTorch", "Hugging Face", "Transformers", "AraBERT", "MARBERTv2", "NLP", "Arabic"],
        githubUrl: "https://github.com/aminebouaouda02/arabic-book-reviews-labr",
        image: "/projects/labr-arabic-reviews.svg",
        highlights: [
          "63,257 real Arabic book reviews (LABR dataset)",
          "AraBERT vs MARBERTv2 fine-tuning, compared head-to-head",
          "Ordinal-aware evaluation: Macro-F1 and Mean Absolute Error",
          "Built as a two-person team project at ENSAM Casablanca",
        ],
        challenge:
          "Arabic's morphology and dialect mix: a model trained on Modern Standard Arabic reads formal text well, but book reviews slip into dialect — exactly why the dialect-trained MARBERTv2 belongs in the comparison.",
      },
      {
        id: "shop-analytics-platform",
        title: "Shop Analytics Platform",
        category: "fullstack",
        featured: false,
        summary: "Finished e-commerce platform with JWT auth, product and order management, Spark sales analytics, and a demo flow.",
        description:
          "A small online shop built end to end: a Spring Boot REST API with JWT authentication and validated DTOs, PostgreSQL storage, a Next.js frontend with a product catalogue, order management and a statistics dashboard, and a PySpark job that computes revenue per category from the sales data. The full stack also runs under Docker Compose with an optional Hadoop HDFS profile, with backend tests, GitHub Actions CI, and a seed-data demo flow so the app can be tried with a demo login.",
        tags: ["Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Apache Spark", "HDFS", "JWT", "Tailwind CSS", "Docker", "GitHub Actions"],
        githubUrl: "https://github.com/aminebouaouda02/shop-analytics-platform",
        image: "/projects/shop-analytics.png",
        highlights: [
          "JWT register and login with protected routes in Spring Security and Next.js",
          "Full product and order CRUD with server-side validation and computed totals",
          "Dashboard KPIs computed live: products, orders, revenue and low-stock alerts",
          "PySpark batch job computing total revenue per category",
          "Docker Compose with an optional Hadoop HDFS + Spark profile",
          "Seed data and demo login, with CI running backend tests and the frontend build",
        ],
        challenge:
          "Keeping the analytics honest: the dashboard KPIs come from live transactional data while the PySpark job aggregates sales in batch, so both paths must reconcile — revenue per category from Spark has to match the orders table it was computed from.",
      },
      {
        id: "pfe-internship-manager",
        title: "PFE Internship Manager",
        category: "fullstack",
        featured: false,
        summary: "Finished platform to manage PFE internship offers and student applications, with Spark statistics and a demo flow.",
        description:
          "A web platform that manages final-year (PFE) internships end to end: companies publish offers, students apply online, supervisors review applications and change their status, and Apache Spark computes statistics such as the most requested skills from the application data. Spring Boot API with JWT security and a Next.js frontend. It also runs under Docker Compose with an optional Hadoop HDFS profile, with backend tests, GitHub Actions CI, and a seed-data demo flow with demo student and supervisor logins.",
        tags: ["Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Apache Spark", "HDFS", "JWT", "Tailwind CSS", "Docker", "GitHub Actions"],
        githubUrl: "https://github.com/aminebouaouda02/pfe-internship-manager",
        image: "/projects/pfe-internship-manager.png",
        highlights: [
          "Internship offers with search, skills filtering and full create, edit and delete",
          "Online applications with a status workflow: PENDING, ACCEPTED, REJECTED",
          "JWT authentication with protected pages for students and supervisors",
          "Spark job computing application statistics, for example most requested skills",
          "Docker Compose with an optional Hadoop HDFS + Spark profile",
          "Seed data and demo logins, with CI running backend tests and the frontend build",
        ],
        challenge:
          "Modelling the application status workflow so a status change is one validated server-side transition — the API updates it via PUT /api/applications/{id}/status and the interface reflects it immediately.",
      },
      {
        id: "hr-mobile-app",
        title: "HR Mobile Management Platform (PFE)",
        category: "fullstack",
        featured: false,
        summary: "Cross-platform HR management application built at GM-Soft: leave requests with a manager-to-HR validation circuit, leave balances, and role-based access.",
        description:
          "End-of-studies (PFE) project engineered for GM-Soft IT Solutions. A comprehensive human-resources management application: employee records, leave and absence requests that follow a validation circuit (employee, then manager, then HR), leave balances tracked per employee, and role-based access for HR admins, managers and employees. Cross-platform Flutter application backed by a Laravel REST API and a relational database.",
        tags: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST API"],
        image: "/projects/hr-mobile-app.svg",
        highlights: [
          "Leave requests with an employee → manager → HR validation circuit",
          "Leave balances tracked per employee",
          "Three roles with distinct permissions: HR admin, manager, employee",
          "Flutter mobile app over a Laravel REST API",
        ],
        challenge:
          "Modelling the leave rules — balances, validation steps, roles — so a request can never skip a step or exceed a balance, consistently across the mobile app and the API.",
      }
    ],

    timeline: [
      {
        id: "edu-ensam",
        year: "Sept 2025 — Present (Exp. 2027)",
        role: "Master's Degree in Big Data & Internet of Things (BDIoT)",
        organization: "ENSAM Casablanca",
        location: "Casablanca, Morocco",
        description:
          "Advanced graduate curriculum focusing on distributed computing architectures, Big Data ecosystems (Hadoop, Spark, Kafka), Machine Learning, and Cloud architectures.",
        skills: ["Big Data", "Hadoop", "Spark", "Machine Learning", "Docker", "Cloud"],
        type: "education",
      },
      {
        id: "edu-licence",
        year: "2024 — 2025",
        role: "Licence Professionnelle in Big Data, Infrastructure et Analyse",
        organization: "EST Fquih Ben Salah",
        location: "Fquih Ben Salah, Morocco",
        description:
          "Specialized in big data storage infrastructure, distributed databases, NoSQL, data analytics pipelines, and server virtualization.",
        skills: ["Big Data", "NoSQL", "Python", "Data Analysis", "Linux", "Virtualization"],
        type: "education",
      },
      {
        id: "exp-gmsoft",
        year: "Apr 2024 — June 2024",
        role: "Stage PFE (End-of-Studies Internship)",
        organization: "GM-Soft IT Solutions Consulting",
        location: "Beni Mellal, Morocco",
        description:
          "Developed a complete mobile HR management application using Flutter (frontend) and Laravel (REST API backend), handling user authentication, role management, and database design.",
        skills: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST API", "Git"],
        type: "work",
      },
      {
        id: "edu-dut",
        year: "2022 — 2024",
        role: "DUT in Génie Informatique",
        organization: "EST Beni Mellal",
        location: "Beni Mellal, Morocco",
        description:
          "Comprehensive foundations in computer science, software engineering, algorithms, object-oriented programming (Java, C, C++), database systems, and networking.",
        skills: ["Java", "C/C++", "SQL", "Software Engineering", "Algorithms", "Web Dev"],
        type: "education",
      },
      {
        id: "exp-us2i",
        year: "Aug 2023 — Sept 2023",
        role: "Stage Technique (Technical Internship)",
        organization: "US2I",
        location: "Beni Mellal, Morocco",
        description:
          "Provided user assistance, first-level technical support, hardware/software troubleshooting, and network setup.",
        skills: ["Technical Support", "Networking", "System Maintenance", "Troubleshooting"],
        type: "work",
      },
      {
        id: "edu-bac",
        year: "2021",
        role: "Baccalauréat in Sciences Physiques",
        organization: "Lycée Bir Anzarane",
        location: "Fquih Ben Salah, Morocco",
        description:
          "Scientific baccalaureate with specialization in Physics and Mathematics, building strong analytical and problem-solving fundamentals.",
        skills: ["Mathematics", "Physics", "Scientific Methodology", "Problem Solving"],
        type: "education",
      },
    ],

    certifications: [
      {
        id: "cert-datacamp-pandas",
        title: "Data Manipulation with pandas",
        issuer: "DataCamp",
        date: "September 2026",
        skills: ["Python", "pandas", "Data Manipulation"],
      },
      {
        id: "cert-aws-academy",
        title: "AWS Academy Cloud Foundations",
        issuer: "AWS Academy",
        date: "November 2026",
        skills: ["Cloud Fundamentals", "AWS Core Services"],
      },
      {
        id: "cert-opencv-vlm",
        title: "Vision Language Models (VLM) Bootcamp — Certificate of Excellence (100%)",
        issuer: "OpenCV University",
        date: "November 2026",
        skills: ["Vision Language Models", "Multimodal AI", "Computer Vision"],
      },
    ],

    ui: {
      nav: {
        about: "About",
        projects: "Projects",
        skills: "Skills",
        certifications: "Certifications",
        timeline: "Timeline",
        contact: "Contact",
        connect: "Let's Connect",
      },
      hero: {
        exploreProjects: "Explore Projects",
        downloadCv: "Download CV",
        getInTouch: "Get In Touch",
        followMe: "Follow me:",
        codeFocus: "AI & ML, Big Data & IoT",
        codeMission: "Scalable distributed intelligence",
        headlinePrefix: "Data Science, Data Engineering &",
        headlineAccent: "Artificial Intelligence",
        badgeDistributed: "Data Engineering",
        badgeML: "Data Science & AI",
        badgeFullstack: "Software Development",
        runCliBtn: "Run CLI >_",
        liveClockCity: "Casablanca, Morocco 🇲🇦",
      },
      projects: {
        tag: "Featured Portfolio",
        title: "Engineering",
        titleAccent: "Showcase",
        subtitle:
          "Four flagship projects first — Legal RAG, Text-to-SQL, VLM and PFE Radar — each with its problem, live demo, GitHub, stack and measured result. The remaining projects are archived below.",
        filterAll: "All Projects",
        filterData: "Big Data & ML",
        filterSystems: "Systems & Simulation",
        filterFullstack: "Full-Stack Web",
        featuredBadge: "Featured",
        caseStudyBtn: "Case Study",
        liveDemoBtn: "Live Demo",
        sourceCodeBtn: "Source Code",
        keyHighlights: "Key Technical Highlights",
        techArchitecture: "Technologies & Architecture",
        challengeTitle: "Behind the Build: Key Engineering Challenge",
        problemTitle: "Problem",
        resultTitle: "Measured result",
        moreTitle: "Archive — More Projects",
        moreSubtitle: "Team platforms, applied ML, and full-stack builds, kept below the four flagship projects.",
      },
      skills: {
        tag: "Technical Competencies",
        title: "Skills &",
        titleAccent: "Technologies",
        subtitle:
          "A comprehensive overview of my toolchain across Big Data ecosystems and AI & Machine Learning.",
        coreCount: "core competencies",
      },
      certifications: {
        tag: "Accreditations & Honors",
        title: "Certifications &",
        titleAccent: "Specializations",
        subtitle:
          "Formal engineering credentials and verified competencies in distributed Big Data and machine learning pipelines.",
      },
      timeline: {
        tag: "Career Journey",
        title: "Experience &",
        titleAccent: "Education",
        subtitle:
          "A chronological timeline of professional experience, engineering roles, and academic foundation.",
      },
      contact: {
        tag: "Let's Connect",
        title: "Get In",
        titleAccent: "Touch",
        subtitle:
          "Open to a 6-month PFE internship in Data & AI from February 2027 (Casablanca). For an opportunity or a technical discussion, my inbox is always open.",
        directContactTitle: "Direct Contact",
        directContactDesc:
          "Feel free to email me directly or copy my email address with one click.",
        viewRepos: "View Repositories →",
        connectLinkedin: "Connect →",
        copyBtn: "Copy",
        copiedBtn: "Copied!",
        sendMessageTitle: "Send a Message",
        sendMessageDesc:
          "Leave a note below and I will respond to your inquiry as soon as possible.",
        nameLabel: "Your Name",
        emailLabel: "Your Email",
        messageLabel: "Message",
        namePlaceholder: "Jane Smith",
        emailPlaceholder: "jane@example.com",
        messagePlaceholder: "Hello! I would love to discuss a project...",
        submitBtn: "Send Message",
        submittingBtn: "Sending...",
        submittedBtn: "Message Sent Successfully! ✓",
      },
      terminal: {
        welcomeTitle: "AmineOS Shell v2.4 (ENSAM Casablanca BDIoT Edition)",
        welcomeSubtitle: "Welcome! Type",
        commandsTitle: "AVAILABLE COMMANDS:",
        cmdAbout: "Personal bio & current focus",
        cmdEnsam: "Master's studies in Big Data & IoT details",
        cmdSkills: "Technical stack and engineering competencies",
        cmdProjects: "Showcase of production and research projects",
        cmdHadoop: "Where I use Hadoop & Spark in my projects",
        cmdContact: "Get direct contact links (Email, LinkedIn, GitHub)",
        cmdClear: "Clear the terminal screen",
        cmdExit: "Close terminal",
        matrixTitle: "CORE COMPETENCY MATRIX:",
        featuredTitle: "FEATURED REPOSITORIES:",
        cmdNotFound: "Command not recognized",
        inputPlaceholder: "type 'help'...",
        ensamSpecialization: "Specialization: Distributed Computing, Hadoop ecosystems, Spark, Kafka, Machine Learning, and Cloud architectures.",
      },
      footer: {
        rights: "All rights reserved. Built with Next.js & TypeScript.",
        tagline: "Engineered for high performance & distributed scale",
        backToTop: "Back to Top",
        serviceStatus: "Service status",
      },
    },
  },

  fr: {
    personal: {
      name: "Amine Bouaouda",
      handle: "@aminebouaouda02",
      role: "Data Science, Data Engineering & IA | Master Big Data & IoT (dernière année) @ ENSAM Casablanca",
      statusBadge: "PFE Data/IA Feb 2027, Casablanca • Stage de 6 mois • Master BDIoT @ ENSAM Casablanca",
      location: "Casablanca, Maroc",
      email: "aminebouaouda4@gmail.com",
      github: "https://github.com/aminebouaouda02",
      linkedin: "https://www.linkedin.com/in/amine-bouaouda",
      bio: "Étudiant en Master Big Data & Internet of Things (BDIoT) à l'ENSAM Casablanca, spécialisé en ingénierie des données et IA appliquée. Je construis des systèmes complets : pipelines Big Data temps réel (Kafka, Spark, Hadoop), modèles de machine learning (Transformers, NLP) et systèmes LLM déployés — un agent Text-to-SQL autonome, un observatoire des offres de stage tournant sur Microsoft Azure et un assistant RAG juridique sur le Code du travail marocain — toujours testés, documentés et livrés par petites étapes vérifiées.",
      resumeUrl: "/cv-amine-bouaouda.pdf",
      avatar: "/avatar.jpg",
      statusActivity: "Étudiant en dernière année de Master Big Data & IoT — ouvert aux stages PFE dès février 2027",
      languages: "Arabe (langue maternelle) · Français (courant) · Anglais : B2 (EnglishScore) / EF SET B1, Reading C2",
      motto: "Simplicité dans la conception, résilience à l'échelle distribuée.",
    },


    stats: [
      { value: "ENSAM", label: "Master BDIoT", sub: "Grande école d'ingénieurs à Casablanca" },
      { value: "63 257", label: "Avis en arabe classifiés", sub: "LABR — AraBERT contre MARBERTv2" },
      { value: "PFE", label: "Logiciel Entreprise", sub: "Solution Flutter & Laravel livrée à GM-Soft" },
      { value: "1 325", label: "Offres de stage indexées", sub: "PFE Radar — en ligne sur Microsoft Azure" },
    ],

    skillCategories: [
      {
        title: "Big Data & Ingénierie des Données",
        iconName: "Database",
        skills: [
          { name: "Hadoop (HDFS, YARN)" },
          { name: "Apache Spark & Kafka" },
          { name: "NoSQL & PostgreSQL / MySQL" },
          { name: "Ingestion & Pipelines de Données" },
          { name: "Stockage Distribué & Analytics" },
          { name: "Power BI" },
        ],
      },
      {
        title: "Intelligence Artificielle & Machine Learning",
        iconName: "Terminal",
        skills: [
          { name: "Python (Data Science & ML)" },
          { name: "Applications RAG & LLM (Groq, Pinecone)" },
          { name: "IA Agentique & Agents LLM (Text-to-SQL, RAG)" },
          { name: "Transformers & NLP (Hugging Face)" },
          { name: "scikit-learn & Évaluation de Modèles" },
          { name: "Déploiement de Modèles & APIs" },
        ],
      },
      {
        title: "Langages & Frameworks Principaux",
        iconName: "Layout",
        skills: [
          { name: "Java & Spring Boot" },
          { name: "Flutter & Dart" },
          { name: "PHP & Laravel" },
          { name: "C & C++" },
          { name: "JavaScript & HTML/CSS" },
        ],
      },
      {
        title: "Infrastructure & Cloud",
        iconName: "Server",
        skills: [
          { name: "Conteneurisation Docker" },
          { name: "Linux & Scripting Shell" },
          { name: "Git & CI/CD GitHub Actions" },
          { name: "Microsoft Azure — Déploiement Réel (VM, AI Search, Functions, Key Vault, Monitor)" },
          { name: "Fondamentaux Cloud AWS" },
        ],
      },
    ],

    projects: [
      {
        id: "text2sql-data-agent",
        title: "Agent IA Text-to-SQL — Agentic AI",
        category: "data",
        featured: true,
        summary: "Agent autonome qui transforme des questions en langage naturel en SQL : il valide la requête (SELECT uniquement), l'exécute en lecture seule sur PostgreSQL, se corrige en cas d'erreur et choisit le bon graphique — 96 % d'exactitude d'exécution sur un jeu d'évaluation de 25 questions.",
        description:
          "Un analyste Text-to-SQL agentique. À partir d'une question en langage naturel, l'agent lit le schéma de la base, génère le SQL, le passe dans un garde-fou de sécurité (instruction unique, SELECT uniquement, liste blanche de tables), l'exécute sur PostgreSQL ouvert en lecture seule et — si la base renvoie une erreur — la réinjecte et réessaie, jusqu'à 3 tentatives. Les résultats reviennent en tableau accompagné d'un graphique Plotly choisi selon la forme du résultat (courbe, barres ou camembert). Mesuré honnêtement : 96 % d'exactitude d'exécution sur un jeu d'évaluation de 25 questions, 46 tests automatisés, déployé en ligne comme application Streamlit adossée à une API FastAPI.",
        tags: ["Python", "Groq (Qwen)", "FastAPI", "Streamlit", "PostgreSQL", "Plotly"],
        demoUrl: "http://130.110.246.177:8000",
        githubUrl: "https://github.com/aminebouaouda02/text2sql-data-agent",
        image: "/projects/text2sql-agent.png",
        highlights: [
          "Boucle agentique : génération consciente du schéma, validation, exécution, auto-correction (3 tentatives max)",
          "Sécurité par conception : garde-fou SELECT uniquement, rôle base de données en lecture seule, timeout d'exécution",
          "96 % d'exactitude d'exécution mesurée sur un jeu d'évaluation de 25 questions",
          "46 tests automatisés ; déployé en ligne sur PostgreSQL",
        ],
        problem: "Les utilisateurs métier veulent des réponses sans écrire de SQL, mais un LLM ne doit jamais exécuter de requêtes arbitraires.",
        result: "24/25 questions d’évaluation correctes (96 %) ; 46 tests automatisés ; exécution SELECT uniquement en lecture seule.",
        challenge:
          "Faire toucher une base de données par un LLM en toute sécurité : le modèle propose, mais un garde-fou déterministe et un rôle en lecture seule décident — et le seul échec restant de l'évaluation est un artefact d'égalité dans le tri, documenté plutôt que caché.",
      },
      {
        id: "pfe-radar",
        title: "PFE Radar — Observatoire des offres de stage (Microsoft Azure)",
        category: "data",
        featured: true,
        summary: "Un observatoire en ligne des offres de stage au Maroc : collecte quotidienne automatisée depuis des sources publiques, extraction des compétences par mots-clés et tableau de bord interrogeable — 1 325 offres, déployé sur Microsoft Azure.",
        description:
          "PFE Radar collecte lui-même les offres de stage publiques au Maroc — sans aucune saisie manuelle — extrait les compétences demandées par chaque offre grâce à un moteur de mots-clés (59 compétences canoniques) et les sert via une API FastAPI et un tableau de bord. Il tourne sur Microsoft Azure : une machine virtuelle héberge l'application et PostgreSQL, Azure AI Search alimente la recherche par pertinence avec repli SQL silencieux, une Azure Function déclenche la chaîne de maintenance quotidienne, les sauvegardes arrivent dans Blob Storage, les secrets vivent dans Key Vault derrière une identité managée, et Azure Monitor surveille la disponibilité. 1 325 offres en production, 100 tests automatisés.",
        tags: ["Python", "FastAPI", "PostgreSQL", "Microsoft Azure"],
        demoUrl: "http://68.210.144.14:8000",
        githubUrl: "https://github.com/aminebouaouda02/azure_pfe_RADAR",
        image: "/projects/pfe-radar.png",
        highlights: [
          "1 325 offres réelles collectées automatiquement depuis des sources publiques",
          "Chaîne quotidienne sur Azure : collecte, synchronisation de la recherche, sauvegarde blob, plus alertes de supervision",
          "Azure AI Search avec repli SQL silencieux ; secrets résolus depuis Key Vault via identité managée",
          "100 tests automatisés, verts en local et sur la VM",
        ],
        problem: "Les offres de stage PFE au Maroc sont dispersées sur des sites publics ; les trouver et les comparer manuellement est lent et incomplet.",
        result: "1 325 offres indexées ; collecte quotidienne automatisée sur Microsoft Azure ; 100 tests automatisés.",
        challenge:
          "Des sources qui résistent : un grand site bloque toutes les IP de datacenter, donc le design ne garde que des sources entièrement automatisées que la VM peut atteindre elle-même — le stock figé reste, la collecte continue là où elle est fiable.",
      },
      {
        id: "legal-rag-assistant",
        title: "Assistant RAG Juridique — Code du travail marocain",
        category: "data",
        featured: true,
        summary: "Assistant RAG sur le Code du travail marocain (loi 65-99) : 578 articles indexés, réponses ancrées dans le texte avec citation obligatoire des articles, déployé en ligne.",
        description:
          "Un assistant de questions-réponses sur l'intégralité du Code du travail marocain. La loi est découpée par article — chaque segment conserve son numéro d'article et sa page — et indexée dans ChromaDB. La recherche a été améliorée avec des embeddings multilingual-e5 et un reranker, et le LLM Groq répond uniquement à partir des articles retrouvés, en les citant ; une question test sur la période d'essai classe l'Article 14 en premier et le cite. Déployé en ligne comme application Streamlit, avec une note d'évaluation honnête : mesurée sur un jeu de questions de référence, la qualité de recherche est rapportée telle quelle, sans embellissement.",
        tags: ["Python", "RAG", "ChromaDB", "Groq", "Streamlit"],
        demoUrl: "http://130.110.246.177:8501",
        githubUrl: "https://github.com/aminebouaouda02/Assistant-Juridique-RAG-Code-du-Travail-Marocain-Loi-65-99-",
        image: "/projects/legal-rag.png",
        highlights: [
          "578 articles de la loi 65-99 indexés, découpés par article avec métadonnées source",
          "Recherche améliorée : embeddings multilingual-e5 + reranker (Article 14 classé n° 1 sur la question de la période d'essai)",
          "Réponses ancrées dans les articles retrouvés, citations obligatoires et refus strict quand le texte ne répond pas",
          "Déployé en ligne (Streamlit) avec repli sur l'ancienne recherche si la nouvelle échoue",
        ],
        problem: "Trouver l’article exact dans le Code du travail marocain est lent, et une réponse juridique sans son article source n’est pas fiable.",
        result: "578 articles indexés ; citations obligatoires ; Article 14 classé premier sur la question test de la période d’essai.",
        challenge:
          "Le texte juridique punit la recherche approximative : le découpage devait suivre la structure propre de la loi — un segment par article — pour qu'une citation pointe toujours sur l'article exact qui répond à la question.",
      },
      {
        id: "vlm-balance-sheet-extraction",
        title: "Extraction de Bilans Comptables par VLM",
        category: "data",
        featured: true,
        summary: "Extraction d'un bilan comptable marocain (format CGNC) en JSON structuré par des modèles vision-langage : deux modèles comparés, 80 postes extraits, totaux réconciliés à 0,00 DH d'écart.",
        description:
          "Un projet de vision par ordinateur qui lit un bilan marocain scanné (SAFACAR NORD, présentation CGNC) et le transforme en JSON structuré. Deux modèles vision-langage ont été comparés face à face sur le même document — un modèle de vision Nemotron et Qwen 2.5-VL 7B — et leurs sorties validées ligne par ligne : 80 postes extraits avec 100 % de précision sur l'échantillon évalué, et les totaux extraits se réconcilient exactement avec les totaux imprimés (0,00 DH d'écart). Réalisé pendant le Bootcamp VLM d'OpenCV University (Certificat d'Excellence, 100 %).",
        tags: ["Python", "VLM", "Nemotron", "Qwen-VL", "OpenCV", "JSON"],
        demoUrl: "http://130.110.246.177:8503",
        githubUrl: "https://github.com/aminebouaouda02/Extraction_Bilans_using_VLM",
        image: "/projects/vlm-extraction.svg",
        highlights: [
          "80 postes extraits d'un vrai bilan CGNC vers un JSON structuré",
          "100 % de précision sur l'échantillon évalué ; totaux réconciliés à 0,00 DH",
          "Deux VLM comparés sur le même document (Nemotron contre Qwen 2.5-VL 7B)",
          "Projet du Bootcamp VLM d'OpenCV University — Certificat d'Excellence (100 %)",
        ],
        problem: "Les bilans marocains au format CGNC arrivent en grilles scannées ; la transcription manuelle en données structurées est lente et source d’erreurs.",
        result: "80 postes extraits ; 100 % de précision sur l’échantillon évalué ; totaux réconciliés à 0,00 DH.",
        challenge:
          "Un bilan est une grille, pas un paragraphe : le modèle doit garder chaque chiffre attaché à la bonne ligne et à la bonne colonne, car une seule cellule décalée casse silencieusement les totaux — c'est le contrôle de réconciliation qui rend l'extraction digne de confiance.",
      },
      {
        id: "talentscope-maroc",
        title: "TalentScope Maroc — Tableau de bord Power BI",
        category: "data",
        featured: false,
        summary: "Tableau de bord Power BI sur 1 364 offres réelles de stage PFE au Maroc : modèle en étoile, mesures DAX et KPI de marché — 634 entreprises, 34 villes, Casablanca à 53,08 % des offres.",
        description:
          "Une vision décisionnelle du marché marocain des stages PFE, construite sur 1 364 offres réelles collectées par PFE Radar et préparées en Python (pandas). Le modèle Power BI suit un schéma en étoile (table de faits des offres, dimensions entreprise, ville, secteur et compétences) avec des mesures DAX pour les KPI principaux : volume d'offres, 634 entreprises recruteuses, 34 villes après nettoyage, et la part de Casablanca à 53,08 %. Publié dans Power BI Service avec une page de vue d'ensemble (cartes KPI et tendances) — la même démarche que des tableaux de bord RH (effectifs, recrutement, turnover).",
        tags: ["Power BI", "DAX", "Modèle en étoile", "Python", "pandas"],
        githubUrl: "https://github.com/aminebouaouda02/talentscope-maroc",
        image: "https://raw.githubusercontent.com/aminebouaouda02/talentscope-maroc/main/screenshots/vue_ensemble.png",
        highlights: [
          "1 364 offres PFE réelles modélisées en schéma en étoile (Power BI)",
          "Mesures DAX pour les KPI : 634 entreprises, 34 villes, Casablanca 53,08 %",
          "Données préparées et nettoyées en Python (pandas) avant modélisation",
          "Publié dans Power BI Service avec cartes KPI et vues de tendances",
        ],
        challenge:
          "Des libellés réels et désordonnés : les noms de villes arrivaient en 47 variantes pour 34 villes réelles — le nettoyage et la conformité des dimensions devaient précéder tout KPI digne de confiance.",
      },
      {
        id: "groq-chatbot",
        title: "Groq Chatbot — Chatbot IA avec Streaming",
        category: "data",
        featured: false,
        summary: "Un chatbot IA propulsé par Groq, avec backend FastAPI et interface web en streaming : double fournisseur, sélecteur de modèles, mode réflexion et pièces jointes PDF/texte — déployé en ligne.",
        description:
          "Une application de chat complète construite sur l'inférence rapide de Groq : réponses en streaming token par token, sélecteur de modèles (Qwen, GPT-OSS et plus), un design double fournisseur — Groq par défaut, un relais gratuit en second fournisseur avec repli automatique en un essai quand il atteint ses limites — un mode réflexion avec panneau de raisonnement repliable, et des pièces jointes (PDF/texte jusqu'à 8 Mo, texte extrait côté serveur) pour que tous les modèles répondent aux questions sur un document. Backend FastAPI, sans état, déployé en ligne.",
        tags: ["Python", "FastAPI", "Groq", "LLM", "Streaming"],
        demoUrl: "http://130.110.246.177:8502",
        githubUrl: "https://github.com/aminebouaouda02/groq-chatbot",
        image: "/projects/groq-chatbot.png",
        highlights: [
          "Réponses en streaming avec sélecteur multi-modèles (catalogue gratuit Groq)",
          "Double fournisseur avec repli automatique quand le relais atteint ses limites",
          "Mode réflexion avec panneau de raisonnement repliable",
          "Pièces jointes PDF/texte (8 Mo) lues par tous les modèles ; déployé en ligne",
        ],
        challenge:
          "Les offres gratuites ont des bords tranchants — budgets de tokens quotidiens, modèles soumis à consentement, images silencieusement ignorées : le design contourne les limites de chaque fournisseur au lieu de prétendre qu'elles n'existent pas.",
      },
      {
        id: "sellsight-big-data-platform",
        title: "SellSight — Plateforme de Vente Big Data (Projet d'Équipe)",
        category: "data",
        featured: false,
        summary: "Plateforme de vente réalisée en équipe avec un pipeline Big Data complet : événements Kafka, analytique Spark, tableaux de bord et recommandations.",
        description:
          "SellSight est un projet d'équipe qui associe une plateforme e-commerce classique à une vraie architecture Big Data. Les événements de vente transitent par Apache Kafka vers PostgreSQL, sont ingérés dans HDFS avec Sqoop, modélisés dans Hive, puis traités par des jobs batch Apache Spark qui alimentent des tableaux de bord et des recommandations de produits. L'application repose sur un backend Spring Boot et un frontend Next.js.",
        tags: ["Apache Kafka", "Apache Spark", "Hadoop", "HDFS", "Hive", "Sqoop", "Spring Boot", "Next.js", "PostgreSQL"],
        githubUrl: "https://github.com/MohammedElMO/SellSight",
        image: "/projects/sellsight.png",
        highlights: [
          "Événements de vente en temps réel diffusés avec Apache Kafka",
          "Analytique batch avec Apache Spark sur HDFS et les tables Hive",
          "Ingestion des données de PostgreSQL vers HDFS automatisée avec Sqoop",
          "Tableaux de bord et recommandations de produits construits sur les données agrégées",
        ],
        challenge:
          "Relier les couches streaming, stockage et batch pour que l'analytique reste cohérente avec les données transactionnelles — événements, tables d'entrepôt et résultats Spark doivent concorder.",
      },
      {
        id: "labr-arabic-reviews",
        title: "LABR — Classification d'Avis de Livres en Arabe",
        category: "data",
        featured: false,
        summary: "Transformers arabes affinés (AraBERT contre MARBERTv2) prédisant la note de 1 à 5 étoiles de 63 257 avis de livres en arabe, avec des métriques ordinales.",
        description:
          "Projet universitaire en binôme (ENSAM Casablanca) sur le jeu de données LABR : 63 257 avis de livres en arabe à classer selon leur note de 1 à 5 étoiles — un problème ordinal, où confondre 4 et 5 étoiles est une erreur plus petite que confondre 1 et 5. Deux Transformers arabes pré-entraînés sont affinés et comparés directement : AraBERT, entraîné sur l'arabe standard moderne, et MARBERTv2, entraîné sur l'arabe dialectal et les réseaux sociaux. L'évaluation utilise le Macro-F1 et l'erreur absolue moyenne (MAE) pour respecter l'ordre des classes.",
        tags: ["PyTorch", "Hugging Face", "Transformers", "AraBERT", "MARBERTv2", "NLP", "Arabe"],
        githubUrl: "https://github.com/aminebouaouda02/arabic-book-reviews-labr",
        image: "/projects/labr-arabic-reviews.svg",
        highlights: [
          "63 257 avis réels de livres en arabe (jeu de données LABR)",
          "Affinage d'AraBERT et de MARBERTv2, comparés directement",
          "Évaluation ordinale : Macro-F1 et erreur absolue moyenne (MAE)",
          "Projet réalisé en binôme à l'ENSAM Casablanca",
        ],
        challenge:
          "La morphologie de l'arabe et le mélange des dialectes : un modèle entraîné sur l'arabe standard lit bien les textes formels, mais les avis de livres glissent vers le dialecte — exactement la raison d'être de la comparaison avec MARBERTv2.",
      },
      {
        id: "shop-analytics-platform",
        title: "Shop Analytics Platform",
        category: "fullstack",
        featured: false,
        summary: "Plateforme e-commerce terminée avec authentification JWT, gestion des produits et des commandes, analytique des ventes avec Spark et flux de démonstration.",
        description:
          "Une petite boutique en ligne construite de bout en bout : une API REST Spring Boot avec authentification JWT et DTO validés, un stockage PostgreSQL, un frontend Next.js avec catalogue produits, gestion des commandes et tableau de bord statistique, et un job PySpark qui calcule le chiffre d'affaires par catégorie à partir des ventes. L'ensemble tourne aussi sous Docker Compose avec un profil Hadoop HDFS optionnel, avec des tests backend, une CI GitHub Actions et un flux de données de démonstration avec une connexion démo.",
        tags: ["Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Apache Spark", "HDFS", "JWT", "Tailwind CSS", "Docker", "GitHub Actions"],
        githubUrl: "https://github.com/aminebouaouda02/shop-analytics-platform",
        image: "/projects/shop-analytics.png",
        highlights: [
          "Inscription et connexion JWT avec routes protégées dans Spring Security et Next.js",
          "CRUD complet des produits et des commandes avec validation côté serveur et totaux calculés",
          "Indicateurs du tableau de bord calculés en direct : produits, commandes, revenus et alertes de stock faible",
          "Job batch PySpark calculant le chiffre d'affaires total par catégorie",
          "Docker Compose avec un profil Hadoop HDFS + Spark optionnel",
          "Données de démonstration et connexion démo, avec une CI qui lance les tests backend et le build frontend",
        ],
        challenge:
          "Garder une analytique fiable : les indicateurs du tableau de bord viennent des données transactionnelles en direct tandis que le job PySpark agrège les ventes en batch — les deux chemins doivent se réconcilier, le chiffre d'affaires par catégorie calculé par Spark devant correspondre à la table des commandes dont il est issu.",
      },
      {
        id: "pfe-internship-manager",
        title: "PFE Internship Manager",
        category: "fullstack",
        featured: false,
        summary: "Plateforme terminée pour gérer les offres de stage PFE et les candidatures des étudiants, avec des statistiques Spark et un flux de démonstration.",
        description:
          "Une plateforme web qui gère les stages de fin d'études (PFE) de bout en bout : les entreprises publient des offres, les étudiants candidatent en ligne, les encadrants examinent les candidatures et modifient leur statut, et Apache Spark calcule des statistiques comme les compétences les plus demandées à partir des candidatures. API Spring Boot avec sécurité JWT et frontend Next.js. Elle tourne aussi sous Docker Compose avec un profil Hadoop HDFS optionnel, avec des tests backend, une CI GitHub Actions et un flux de données de démonstration avec des connexions démo étudiant et encadrant.",
        tags: ["Spring Boot", "Next.js", "TypeScript", "PostgreSQL", "Apache Spark", "HDFS", "JWT", "Tailwind CSS", "Docker", "GitHub Actions"],
        githubUrl: "https://github.com/aminebouaouda02/pfe-internship-manager",
        image: "/projects/pfe-internship-manager.png",
        highlights: [
          "Offres de stage avec recherche, filtrage par compétences et création, modification et suppression complètes",
          "Candidatures en ligne avec un workflow de statuts : PENDING, ACCEPTED, REJECTED",
          "Authentification JWT avec pages protégées pour les étudiants et les encadrants",
          "Job Spark calculant les statistiques des candidatures, par exemple les compétences les plus demandées",
          "Docker Compose avec un profil Hadoop HDFS + Spark optionnel",
          "Données de démonstration et connexions démo, avec une CI qui lance les tests backend et le build frontend",
        ],
        challenge:
          "Modéliser le workflow des statuts de candidature pour qu'un changement de statut soit une transition unique et validée côté serveur — l'API le met à jour via PUT /api/applications/{id}/status et l'interface le reflète immédiatement.",
      },
      {
        id: "hr-mobile-app",
        title: "Plateforme Mobile de Gestion RH (PFE)",
        category: "fullstack",
        featured: false,
        summary: "Application de gestion RH réalisée chez GM-Soft : demandes de congés avec circuit de validation responsable puis RH, soldes de congés et accès par rôles.",
        description:
          "Projet de fin d'études (PFE) réalisé pour GM-Soft IT Solutions. Une application complète de gestion des ressources humaines : dossiers des employés, demandes de congés et d'absences suivant un circuit de validation (employé, puis responsable, puis RH), soldes de congés suivis par employé, et accès par rôles pour les administrateurs RH, les responsables et les employés. Application mobile Flutter multiplateforme adossée à une API REST Laravel et une base de données relationnelle.",
        tags: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "API REST"],
        image: "/projects/hr-mobile-app.svg",
        highlights: [
          "Demandes de congés avec circuit de validation employé → responsable → RH",
          "Soldes de congés suivis par employé",
          "Trois rôles aux permissions distinctes : admin RH, responsable, employé",
          "Application mobile Flutter sur une API REST Laravel",
        ],
        challenge:
          "Modéliser les règles de congés — soldes, étapes de validation, rôles — pour qu'une demande ne puisse jamais sauter une étape ni dépasser un solde, de façon cohérente entre l'application mobile et l'API.",
      }
    ],

    timeline: [
      {
        id: "edu-ensam",
        year: "Sept 2025 — Présent (Diplôme 2027)",
        role: "Master en Big Data & Internet of Things (BDIoT)",
        organization: "ENSAM Casablanca",
        location: "Casablanca, Maroc",
        description:
          "Cursus d'excellence axé sur les architectures distribuées, les écosystèmes Big Data (Hadoop, Spark, Kafka), le Machine Learning et le Cloud Computing.",
        skills: ["Big Data", "Hadoop", "Spark", "Machine Learning", "Docker", "Cloud"],
        type: "education",
      },
      {
        id: "edu-licence",
        year: "2024 — 2025",
        role: "Licence Professionnelle en Big Data, Infrastructure et Analyse",
        organization: "EST Fquih Ben Salah",
        location: "Fquih Ben Salah, Maroc",
        description:
          "Spécialisation approfondie en stockage massif de données, bases de données distribuées et NoSQL, pipelines d'analyse et virtualisation de serveurs.",
        skills: ["Big Data", "NoSQL", "Python", "Analyse de Données", "Linux", "Virtualisation"],
        type: "education",
      },
      {
        id: "exp-gmsoft",
        year: "Avr 2024 — Juin 2024",
        role: "Stage PFE (Projet de Fin d'Études)",
        organization: "GM-Soft IT Solutions Consulting",
        location: "Beni Mellal, Maroc",
        description:
          "Développement complet d'une application mobile de gestion RH en Flutter (frontend) et Laravel (API REST backend), gestion de l'authentification et conception de la base de données.",
        skills: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "API REST", "Git"],
        type: "work",
      },
      {
        id: "edu-dut",
        year: "2022 — 2024",
        role: "DUT en Génie Informatique",
        organization: "EST Beni Mellal",
        location: "Beni Mellal, Maroc",
        description:
          "Formation fondamentale en informatique, génie logiciel, algorithmique avancée, programmation orientée objet (Java, C, C++), bases de données et réseaux.",
        skills: ["Java", "C/C++", "SQL", "Génie Logiciel", "Algorithmique", "Dév Web"],
        type: "education",
      },
      {
        id: "exp-us2i",
        year: "Août 2023 — Sept 2023",
        role: "Stage Technique",
        organization: "US2I",
        location: "Beni Mellal, Maroc",
        description:
          "Assistance aux utilisateurs, support technique de premier niveau, diagnostic matériel/logiciel et configuration réseau.",
        skills: ["Support Technique", "Réseaux", "Maintenance Système", "Dépannage"],
        type: "work",
      },
      {
        id: "edu-bac",
        year: "2021",
        role: "Baccalauréat en Sciences Physiques",
        organization: "Lycée Bir Anzarane",
        location: "Fquih Ben Salah, Maroc",
        description:
          "Baccalauréat scientifique avec orientation en Physique et Mathématiques, développant une rigueur analytique solide.",
        skills: ["Mathématiques", "Physique", "Méthodologie Scientifique", "Analyse"],
        type: "education",
      },
    ],

    certifications: [
      {
        id: "cert-datacamp-pandas",
        title: "Manipulation de données avec pandas",
        issuer: "DataCamp",
        date: "septembre 2026",
        skills: ["Python", "pandas", "Manipulation de données"],
      },
      {
        id: "cert-aws-academy",
        title: "AWS Academy — Fondamentaux du Cloud",
        issuer: "AWS Academy",
        date: "novembre 2026",
        skills: ["Fondamentaux du cloud", "Services AWS de base"],
      },
      {
        id: "cert-opencv-vlm",
        title: "Bootcamp Vision Language Models (VLM) — Certificat d'Excellence (100 %)",
        issuer: "OpenCV University",
        date: "novembre 2026",
        skills: ["Modèles vision-langage", "IA multimodale", "Vision par ordinateur"],
      },
    ],

    ui: {
      nav: {
        about: "À propos",
        projects: "Projets",
        skills: "Compétences",
        certifications: "Certifications",
        timeline: "Parcours",
        contact: "Contact",
        connect: "Me Contacter",
      },
      hero: {
        exploreProjects: "Explorer les Projets",
        downloadCv: "Télécharger CV",
        getInTouch: "Prendre Contact",
        followMe: "Me suivre :",
        codeFocus: "IA & ML, Big Data & IoT",
        codeMission: "Intelligence distribuée et passage à l'échelle",
        headlinePrefix: "Data Science, Data Engineering &",
        headlineAccent: "Intelligence Artificielle",
        badgeDistributed: "Data Engineering",
        badgeML: "Data Science & IA",
        badgeFullstack: "Développement Logiciel",
        runCliBtn: "Lancer CLI >_",
        liveClockCity: "Casablanca, Maroc 🇲🇦",
      },
      projects: {
        tag: "Projets à la Une",
        title: "Réalisations",
        titleAccent: "Ingénierie",
        subtitle:
          "Quatre projets phares d’abord — Legal RAG, Text-to-SQL, VLM et PFE Radar — chacun avec son problème, sa démo, GitHub, sa stack et son résultat mesuré. Les autres projets sont archivés ci-dessous.",
        filterAll: "Tous les Projets",
        filterData: "Big Data & IA",
        filterSystems: "Systèmes & Simulation",
        filterFullstack: "Full-Stack Web",
        featuredBadge: "À la Une",
        caseStudyBtn: "Étude de cas",
        liveDemoBtn: "Démo en direct",
        sourceCodeBtn: "Code Source",
        keyHighlights: "Points Techniques Clés",
        techArchitecture: "Technologies & Architecture",
        challengeTitle: "Dans les coulisses : Le Défi Technique",
        problemTitle: "Problème",
        resultTitle: "Résultat mesuré",
        moreTitle: "Archive — Autres Projets",
        moreSubtitle: "Plateformes d'équipe, ML appliqué et réalisations full-stack, conservées sous les quatre projets phares.",
      },
      skills: {
        tag: "Compétences Techniques",
        title: "Compétences &",
        titleAccent: "Technologies",
        subtitle:
          "Aperçu détaillé de mes outils à travers les écosystèmes Big Data et l'IA / Machine Learning.",
        coreCount: "compétences clés",
      },
      certifications: {
        tag: "Accréditations & Titres",
        title: "Certifications &",
        titleAccent: "Spécialisations",
        subtitle:
          "Titres académiques et compétences validées en systèmes Big Data distribués et pipelines de Machine Learning.",
      },
      timeline: {
        tag: "Parcours Professionnel",
        title: "Expériences &",
        titleAccent: "Formations",
        subtitle:
          "Chronologie de mon parcours professionnel, de mes stages techniques et de ma formation académique.",
      },
      contact: {
        tag: "Contactez-Moi",
        title: "Entrons en",
        titleAccent: "Contact",
        subtitle:
          "Ouvert à un stage PFE de 6 mois en Data & IA à partir de février 2027 (Casablanca). Pour une opportunité ou un échange technique, ma boîte mail est grande ouverte.",
        directContactTitle: "Coordonnées Directes",
        directContactDesc:
          "Écrivez-moi directement par email ou copiez mon adresse en un clic.",
        viewRepos: "Voir les Dépôts →",
        connectLinkedin: "Se Connecter →",
        copyBtn: "Copier",
        copiedBtn: "Copié !",
        sendMessageTitle: "Laisser un Message",
        sendMessageDesc:
          "Remplissez le formulaire ci-dessous et je vous répondrai dans les plus brefs délais.",
        nameLabel: "Votre Nom",
        emailLabel: "Votre Adresse Email",
        messageLabel: "Votre Message",
        namePlaceholder: "Votre Nom complet",
        emailPlaceholder: "nom@exemple.com",
        messagePlaceholder: "Bonjour Amine, je souhaiterais échanger avec toi sur...",
        submitBtn: "Envoyer le Message",
        submittingBtn: "Envoi en cours...",
        submittedBtn: "Message Envoyé avec Succès ! ✓",
      },
      terminal: {
        welcomeTitle: "AmineOS Shell v2.4 (Édition ENSAM Casablanca BDIoT)",
        welcomeSubtitle: "Bienvenue ! Tapez",
        commandsTitle: "COMMANDES DISPONIBLES :",
        cmdAbout: "Biographie personnelle & vision d'ingénierie",
        cmdEnsam: "Détails du Master en Big Data & IoT à l'ENSAM",
        cmdSkills: "Stack technique & compétences clés",
        cmdProjects: "Présentation des réalisations & projets",
        cmdHadoop: "Où j'utilise Hadoop & Spark dans mes projets",
        cmdContact: "Coordonnées directes (Email, LinkedIn, GitHub)",
        cmdClear: "Effacer l'écran du terminal",
        cmdExit: "Fermer le terminal",
        matrixTitle: "MATRICE DES COMPÉTENCES CLÉS :",
        featuredTitle: "RÉALISATIONS À LA UNE :",
        cmdNotFound: "Commande non reconnue",
        inputPlaceholder: "tapez 'help'...",
        ensamSpecialization: "Spécialisation : Calcul Distribué, écosystèmes Hadoop, Spark, Kafka, Machine Learning et architectures Cloud.",
      },
      footer: {
        rights: "Tous droits réservés. Conçu avec Next.js & TypeScript.",
        tagline: "Ingénierie haute performance & échelle distribuée",
        backToTop: "Haut de page",
        serviceStatus: "État des services",
      },
    },
  },
};
