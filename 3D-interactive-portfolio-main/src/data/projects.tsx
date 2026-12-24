export type ProjectCategory =
  | "All"
  | "AI & Agents"
  | "ML & Science"
  | "Full-Stack"
  | "Security & Cloud";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  badge?: "Featured" | "Collaborator" | "Hackathon" | "Kaggle";
  src: string;
  live: string;
  github: string;
  githubSecondary?: { label: string; url: string };
  embeddable: boolean;
  embedNote?: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Agents",
  "ML & Science",
  "Full-Stack",
  "Security & Cloud",
];

const projects: Project[] = [
  {
    id: "ple-3d-studio",
    title: "PLE-Graph-Harness & PLE 3D Studio",
    tagline: "Autonomous Physical-Engineering Agent & 3D Physics Twin",
    category: "AI & Agents",
    badge: "Featured",
    src: "/assets/projects-screenshots/ple-3d-studio.webp",
    live: "https://ple-3d-studio.vercel.app",
    github: "https://github.com/shreyanshcode-web/ple-graph-harness",
    githubSecondary: {
      label: "3D Studio Repo",
      url: "https://github.com/shreyanshcode-web/ple-3d-studio",
    },
    embeddable: true,
    summary:
      "Model-agnostic agent harness for Google's Physical-Engineering's Last Exam paired with a decoupled React + Three.js + cannon-es 6-DOF Blender/Unreal Chaos simulation studio.",
    architecture:
      "WebSocket Protocol v1 harness -> Bitemporal Graph Memory + AES-256-GCM/HKDF encrypted Redis L1 & SQLite WAL L2 cache -> Merkle HMAC audit ledger -> MCP tool router -> Interactive 3D CAD/Physics client.",
    highlights: [
      "AES-256-GCM & ChaCha20-Poly1305 AEAD envelope encryption with HKDF-SHA512 subkey separation",
      "Kaggle GRPO RL clash routing policy (0.00 to 0.90 eval accuracy across 64 epochs)",
      "Zero-trust SecurityGuard (path traversal, .env blocking, regex secret redaction)",
      "Interactive 3D Blender BMesh CAD kernel & cannon-es 6-DOF physics sandbox",
    ],
    stack: [
      "Python",
      "WebSockets",
      "MCP",
      "React",
      "Three.js",
      "cannon-es",
      "Redis",
      "SQLite WAL",
      "GRPO RL",
      "AES-256-GCM",
    ],
  },
  {
    id: "venture-iq",
    title: "VentureIQ",
    tagline: "Startup Risk Engine & Financial Simulation Platform",
    category: "ML & Science",
    badge: "Featured",
    src: "/assets/projects-screenshots/venture-iq.webp",
    live: "https://venture-iq-blush.vercel.app",
    github: "https://github.com/shreyanshcode-web/-venture-iq-",
    embeddable: true,
    summary:
      "Full-stack founder analytics workspace evaluating startup ideas with capital runway, Monte Carlo simulations, success probability modeling, and SQL/CSV data ingestion.",
    architecture:
      "Next.js App Router (Prisma, Drizzle, Radix UI) -> FastAPI / SQLAlchemy ML engine (XGBoost, LightGBM, CatBoost, Scikit-learn) -> bcrypt Auth & quantitative risk report pipelines.",
    highlights: [
      "Ensemble risk scoring combining XGBoost, LightGBM, CatBoost, and Scikit-learn",
      "Interactive Monte Carlo simulations & capital runway projections",
      "Database sync scheduler, CSV ingestion, and bcrypt-secured authentication",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Drizzle",
      "FastAPI",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "Scikit-learn",
    ],
  },
  {
    id: "civic-pulse",
    title: "CivicPulse AI",
    tagline: "Multilingual Citizen Feedback & Geospatial Policy Engine",
    category: "Security & Cloud",
    badge: "Featured",
    src: "/assets/projects-screenshots/civic-pulse.webp",
    live: "https://civic-pulse-five-nu.vercel.app",
    github: "https://github.com/shreyanshcode-web/civic-pulse",
    embeddable: true,
    summary:
      "Geospatial civic intelligence platform turning multilingual citizen reports (audio/file/location) into explainable priority scores, backed by formal RBAC API audits.",
    architecture:
      "Static Policy Dashboard & Expo Mobile App -> FastAPI + PyJWT -> PostgreSQL/PostGIS + pgvector -> Celery/Redis async workers + MinIO object storage.",
    highlights: [
      "Formal API_AUDIT.md testing RBAC 403 boundaries & PII-redacted AI trace routes",
      "Converted unhandled empty-body HTTP 500 error into 422 JSON validation envelope",
      "sentence-transformers & faster-whisper optional local AI stack with 25 passing tests",
    ],
    stack: [
      "FastAPI",
      "PostgreSQL/PostGIS",
      "pgvector",
      "Redis",
      "Celery",
      "MinIO",
      "Expo",
      "PyJWT",
    ],
  },
  {
    id: "viraasat",
    title: "Viraasat",
    tagline: "AI-Driven Heritage Artisan Marketplace (Collaborator)",
    category: "Full-Stack",
    badge: "Collaborator",
    src: "/assets/projects-screenshots/viraasat.webp",
    live: "https://www.virrasat.in",
    github: "https://github.com/Aayush9-spec/viraasat",
    embeddable: false,
    embedNote:
      "www.virrasat.in enforces X-Frame-Options: SAMEORIGIN to protect Clerk auth & Razorpay checkout. Inspect the live screenshot below or launch in a new tab.",
    summary:
      "Direct-to-artisan Indian heritage marketplace collaborating with Aayush9-spec, uniting AI listing enhancement, GI-tag craft discovery, fraud scoring, and secure payments.",
    architecture:
      "Next.js 16 / React 19 PWA (Clerk Auth) -> Firebase Firestore/Storage -> FastAPI AI pipeline (Gemini/Genkit, Cloud Vision, Speech-to-Text, Scikit-learn, NetworkX) -> Razorpay HMAC webhooks.",
    highlights: [
      "Google Cloud Vision enhancement, Speech-to-Text & Gemini storytelling copy",
      "Scikit-learn pricing, demand forecasting & anomaly fraud detection",
      "NetworkX GI-tag craft knowledge graph & SQLite provenance ledger",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Clerk",
      "Firebase",
      "FastAPI",
      "Gemini",
      "Scikit-learn",
      "NetworkX",
      "Razorpay",
    ],
  },
  {
    id: "opti-doc",
    title: "OptiDoc (OptiDock AI)",
    tagline: "Rust-First Autonomous Docker Optimization Agent (Collaborator)",
    category: "Security & Cloud",
    badge: "Collaborator",
    src: "/assets/projects-screenshots/opti-doc.webp",
    live: "",
    github: "https://github.com/Aayush9-spec/opti-doc",
    embeddable: false,
    embedNote:
      "OptiDock AI is a terminal-first Rust CLI workspace (its former Vercel preview URL currently returns 404). Review the architecture preview and explore the source repo on GitHub.",
    summary:
      "Modular Rust workspace (optidock-cli/core/analyzer/runner/agent) that scans repos, detects Dockerfile anti-patterns, benchmarks smaller builds, and rolls back safely.",
    architecture:
      "User Repo -> Rust CLI -> Context Scanner -> Rule Engine -> Multi-LLM Optimizer (OpenAI/Claude/Gemini/OpenRouter/Ollama) -> Build & Benchmark Runner -> Rollback Deploy Agent + Supabase context.",
    highlights: [
      "5-crate Rust systems architecture for concurrent builds, logs, and live metrics",
      "Baseline-vs-optimized Docker image benchmarking with rollback safety",
      "Supabase-backed operator auth and chat context persistence",
    ],
    stack: [
      "Rust",
      "Docker",
      "CLI Agent",
      "Supabase",
      "OpenAI",
      "Claude",
      "Gemini",
      "Ollama",
    ],
  },
  {
    id: "agent-users",
    title: "Agent User",
    tagline: "Document-Grounded Multi-Agent Scenario & Graph Simulator",
    category: "AI & Agents",
    badge: "Featured",
    src: "/assets/projects-screenshots/agent-users.webp",
    live: "https://agent-users.vercel.app",
    github: "https://github.com/shreyanshcode-web/agent-users",
    embeddable: true,
    summary:
      "Interactive English-language scenario simulator that extracts entities/relationships from uploaded docs, builds a Zep Cloud knowledge graph, and runs multi-agent simulations.",
    architecture:
      "Vue 3 + Vite + D3/OGL Graph UI -> Flask / Gunicorn API -> PyMuPDF parser -> Zep Cloud Knowledge Graph -> CAMEL-AI / OASIS social simulation engine.",
    highlights: [
      "PDF/text entity extraction feeding dynamic bitemporal knowledge graphs",
      "Multi-agent social scenario execution via CAMEL-OASIS",
      "Interactive D3 & WebGL (OGL) graph exploration dashboard",
    ],
    stack: [
      "Vue 3",
      "Vite",
      "D3.js",
      "OGL",
      "Flask",
      "CAMEL-OASIS",
      "Zep Cloud",
      "PyMuPDF",
    ],
  },
  {
    id: "proact-agent-jinx",
    title: "Jinx (PROACT-Agent-Jinx)",
    tagline: "Autonomous Sandboxed Engineering & Coding Agent",
    category: "AI & Agents",
    badge: "Featured",
    src: "/assets/projects-screenshots/proact-agent-jinx.webp",
    live: "https://proact-agent-jinx.vercel.app",
    github: "https://github.com/shreyanshcode-web/PROACT-Agent-jinx",
    embeddable: true,
    summary:
      "Modular Python engineering agent turning natural-language goals into sandboxed code execution, automated verification, and auditable delivery.",
    architecture:
      "Web Ops Console -> FastAPI server -> Jinx Orchestrator -> Sandboxed exec_service -> Evergreen/rolling memory + embeddings retrieval with LRU/TTL coalesced cache.",
    highlights: [
      "Dedicated logging, error recovery, and retry/timeout model wrappers",
      "Real-time snippet caching with file-watcher invalidation",
      "Supports OpenAI & Google Gemini backends with autotuning",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Gemini",
      "OpenAI",
      "Embeddings RAG",
      "Sandbox Exec",
    ],
  },
  {
    id: "evo-ai-wallet",
    title: "Evo AI Wallet",
    tagline: "AI Crypto Portfolio & Market Intelligence Dashboard",
    category: "Full-Stack",
    badge: "Hackathon",
    src: "/assets/projects-screenshots/evo-ai-wallet.webp",
    live: "https://evo-ai-wallet-two.vercel.app",
    github: "https://github.com/shreyanshcode-web/evo-ai-wallet",
    embeddable: true,
    summary:
      "Namespace Hackathon crypto analysis & portfolio tracker integrating Groq/Gork predictive market insights, CryptoNewz headlines, and CoinMarketCap metrics.",
    architecture:
      "React + Vite + TypeScript + Radix UI/Tailwind -> Express proxy backend (no client-side API key exposure) -> Market & sentiment feeds.",
    highlights: [
      "Live crypto market feed, coin analyzer & smart price alert views",
      "Backend Express proxy removing API credentials from browser bundles",
      "Built during Namespace Community Hackathon (Top 100)",
    ],
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Express",
      "Groq/Gork API",
    ],
  },
  {
    id: "carbon-predictor",
    title: "GreenMind AI (Carbon Predictor)",
    tagline: "Personal Carbon Digital Twin & Microservices Platform",
    category: "Security & Cloud",
    badge: "Hackathon",
    src: "/assets/projects-screenshots/carbon-predictor.webp",
    live: "https://carbon-predictor.vercel.app",
    github: "https://github.com/shreyanshcode-web/carbon-predictor-",
    embeddable: true,
    summary:
      "Express microservice gateway orchestrating five services for carbon tracking, ML emission forecasting, PBKDF2-SHA512 authentication, and Gemini reduction coaching.",
    architecture:
      "Static Digital Twin UI -> API Gateway (security headers, rate limit) -> User, Carbon Engine, ML Predictor, Recommendation (Gemini) & Chat microservices.",
    highlights: [
      "Salted PBKDF2-SHA512 auth with crypto.timingSafeEqual verification",
      "Mobility, Energy, Food & Waste Digital Twin + What-If simulator",
      "Verified gateway & ML predictor test suites",
    ],
    stack: [
      "Node.js",
      "Express",
      "Microservices",
      "Gemini AI",
      "PBKDF2-SHA512",
      "Google Cloud",
    ],
  },
  {
    id: "ecogrid-sentinel",
    title: "EcoGrid Sentinel (SIH1379)",
    tagline: "Sentinel-2 Transmission Corridor Vegetation Risk AI",
    category: "ML & Science",
    badge: "Hackathon",
    src: "/assets/projects-screenshots/ecogrid-sentinel.webp",
    live: "https://ecogrid-sentinel.vercel.app",
    github: "https://github.com/shreyanshcode-web/EcoGrid-Sentinel",
    embeddable: true,
    summary:
      "8-stage geospatial pipeline analyzing 10m Sentinel-2 NDVI imagery across 379 Indian 220 kV+ power transmission lines (1,659 labeled observations).",
    architecture:
      "Sentinel-2 & GatiShakti Shapefiles -> GeoPandas / Rasterio / Shapely feature pipeline -> Scikit-learn risk model -> FastAPI -> React + Leaflet map.",
    highlights: [
      "379 Indian 220 kV+ transmission lines mapped at 10m resolution",
      "1,659 labeled observations powering corridor encroachment risk scoring",
      "Interactive Leaflet map explorer backed by FastAPI",
    ],
    stack: [
      "Python",
      "FastAPI",
      "GeoPandas",
      "Rasterio",
      "Shapely",
      "Scikit-learn",
      "React",
      "Leaflet",
    ],
  },
  {
    id: "elec-know",
    title: "Election Copilot (ELEC-KNOW)",
    tagline: "Multilingual Civic Education AI & Hardened REST API",
    category: "Security & Cloud",
    src: "/assets/projects-screenshots/elec-know.webp",
    live: "https://elec-know.vercel.app",
    github: "https://github.com/shreyanshcode-web/ELEC-KNOW",
    embeddable: true,
    summary:
      "Gemini-powered voter education assistant covering 12+ regional Indian languages with Helmet headers, strict CORS, tiered rate limiting, and Secret Manager.",
    architecture:
      "React 19 / TypeScript / Tailwind -> Express (Helmet, CORS, rate limit, Google OAuth) -> PostgreSQL + Redis + Secret Manager + Kafka worker hooks.",
    highlights: [
      "23/23 passing Jest/Supertest integration tests",
      "12+ regional Indian language translations & neutral election guidance",
      "OWASP-aligned headers, OAuth state TTL, and tiered AI rate limits",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Express",
      "Helmet",
      "PostgreSQL",
      "Redis",
      "Gemini AI",
      "Secret Manager",
    ],
  },
  {
    id: "croud-manager",
    title: "SV-Companion (Crowd Manager)",
    tagline: "Real-Time Smart Event & Venue Crowd Intelligence",
    category: "Full-Stack",
    src: "/assets/projects-screenshots/croud-manager.webp",
    live: "https://croud-manager.vercel.app",
    github: "https://github.com/shreyanshcode-web/croud-manager",
    embeddable: true,
    summary:
      "Live venue companion streaming 3-second gate, food queue, parking, and transit telemetry with pressure scoring, exit planning, and Gemini recommendations.",
    architecture:
      "React + Vite + Recharts PWA -> Express + express-ws WebSockets -> KafkaJS, Redis, BigQuery & Firestore adapters -> Context-injected Gemini chat.",
    highlights: [
      "3s real-time telemetry updates predicting shortest gate & queue waits",
      "Exit planner calculating beat-the-rush advice across transit ETAs",
      "Cloud-ready BigQuery, Pub/Sub, Firestore & KafkaJS modules",
    ],
    stack: [
      "React",
      "Vite",
      "Recharts",
      "Express",
      "WebSockets",
      "KafkaJS",
      "Redis",
      "BigQuery",
    ],
  },
  {
    id: "job-shorter",
    title: "Job Shorter",
    tagline: "Explainable Candidate-to-JD Talent Matching Engine",
    category: "AI & Agents",
    src: "/assets/projects-screenshots/job-shorter.webp",
    live: "https://job-shorter.vercel.app",
    github: "https://github.com/shreyanshcode-web/job-shorter",
    embeddable: true,
    summary:
      "Talent intelligence prototype parsing job descriptions into hiring blueprints, expanding skills via a graph, and returning explainable cosine-ranked shortlists.",
    architecture:
      "Next.js 15 / React 19 / TypeScript -> FastAPI + Pydantic -> Hashed deterministic embeddings + skill-graph expansion + recruiter copilot.",
    highlights: [
      "Multi-factor weighted ranking with transparent strengths/gaps breakdown",
      "Skill-graph expansion inferring adjacent competencies",
      "Docker Compose ready with PostgreSQL, Qdrant & Neo4j definitions",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "FastAPI",
      "Pydantic",
      "Cosine Retrieval",
    ],
  },
  {
    id: "research-blogs",
    title: "Personal Blog Platform (Research Blogs)",
    tagline: "Full-Stack Publishing, Clerk Auth & ML Moderation",
    category: "Full-Stack",
    src: "/assets/projects-screenshots/research-blogs.webp",
    live: "https://reseach-blogs.vercel.app",
    github: "https://github.com/shreyanshcode-web/reseach-blogs",
    embeddable: true,
    summary:
      "Modern creator publishing platform with BlockNote rich editor, Clerk authentication, analytics, social follows, and Scikit-learn/profanity moderation.",
    architecture:
      "React + Vite + BlockNote + Three.js/GSAP -> FastAPI + SQLAlchemy/SQLite + Redis + Kafka hooks + Gemini & Scikit-learn moderation.",
    highlights: [
      "Rich draft/story publishing with creator dashboard & follower feeds",
      "Clerk authentication paired with backend JWT verification",
      "Three.js & GSAP visual storytelling enhancements",
    ],
    stack: [
      "React",
      "Vite",
      "BlockNote",
      "Clerk",
      "FastAPI",
      "SQLAlchemy",
      "Redis",
      "Three.js",
    ],
  },
  {
    id: "new-agent-os",
    title: "WorkOS AI (New Agent OS)",
    tagline: "10-Layer Go/gRPC Enterprise Multi-Agent Orchestrator",
    category: "AI & Agents",
    src: "/assets/projects-screenshots/new-agent-os.webp",
    live: "https://new-agent-os.vercel.app",
    github: "https://github.com/shreyanshcode-web/new-agent-OS",
    embeddable: true,
    summary:
      "Autonomous enterprise OS architecture where an Executive Planner orchestrates specialized HR, Sales, Dev, Marketing, Knowledge & Analytics agents.",
    architecture:
      "Dependency-free Web Command Center -> Go Orchestrator (gRPC) -> Specialized Python & Go agent workers -> Redis memory & event bus -> Docker/K8s manifests.",
    highlights: [
      "10-layer distributed multi-agent decomposition & conflict resolution",
      "Go gRPC backbone paired with Python worker agents",
      "Docker Compose & Kubernetes deployment blueprints",
    ],
    stack: ["Go", "gRPC", "Python", "Redis", "Docker", "Kubernetes"],
  },
  {
    id: "free-claude",
    title: "OpenRouter Proxy (Free-Claude)",
    tagline: "Anthropic /v1/messages Proxy for Claude Code & OpenRouter",
    category: "AI & Agents",
    src: "/assets/projects-screenshots/free-claude.webp",
    live: "https://free-claude-kappa.vercel.app",
    github: "https://github.com/shreyanshcode-web/Free-claude-",
    embeddable: true,
    summary:
      "Express API translator exposing an Anthropic-compatible POST /v1/messages endpoint backed by OpenRouter models with dynamic chat model switching.",
    architecture:
      "Static Test Console / Claude Code CLI -> Express adapter (/v1/messages) -> OpenRouter Chat Completions API.",
    highlights: [
      "Runtime `model <name>` switching without restarting the proxy",
      "Drop-in Anthropic shape enabling multi-provider agent testing",
      "Zero heavy dependencies — fast, deployable Node.js gateway",
    ],
    stack: ["Node.js", "Express", "OpenRouter API", "Claude Code", "REST"],
  },
  {
    id: "ml-heart-health",
    title: "Heart Failure Risk Predictor",
    tagline: "Clinical RandomForest Prediction API & Web Interface",
    category: "ML & Science",
    src: "/assets/projects-screenshots/ml-heart-health.webp",
    live: "https://ml-heart-health.vercel.app",
    github: "https://github.com/shreyanshcode-web/ml-heart-health",
    embeddable: true,
    summary:
      "Supervised clinical risk service serving a 100-tree Scikit-learn RandomForestClassifier trained on 12 patient features with automatic CSV retraining fallback.",
    architecture:
      "Clinical Web UI -> FastAPI (Pydantic feature validation) -> joblib/pickle RandomForest model with sklearn compatibility smoke-check & CSV fallback.",
    highlights: [
      "12 validated clinical inputs (ejection fraction, creatinine, sodium, CPK)",
      "Self-healing model loader verifies cross-version inference on startup",
      "Clean probability scoring & reference ranges UI",
    ],
    stack: ["Python", "FastAPI", "Scikit-learn", "Pandas", "Pydantic"],
  },
  {
    id: "yolo-project",
    title: "PathFinder Vision (YOLO Project)",
    tagline: "Assistive YOLO + MiDaS Depth + A* Navigation System",
    category: "ML & Science",
    src: "/assets/projects-screenshots/yolo-project.webp",
    live: "https://yolo-project-alpha.vercel.app",
    github: "https://github.com/shreyanshcode-web/yolo-project-",
    embeddable: true,
    summary:
      "Assistive navigation system for the visually impaired uniting YOLOv5/v8 detection, MiDaS monocular depth estimation, A*/Dijkstra planning, and spatial audio cues.",
    architecture:
      "Web Console / PyQt5 GUI -> FastAPI planner -> YOLOv5/v8 + MiDaS DPT depth + heapq A*/Dijkstra clearance grid + DeepFace/BLIP/ElevenLabs cues.",
    highlights: [
      "Priority-queue A* & Dijkstra obstacle-avoidance grid pathfinding",
      "Preset indoor hallway, crossing & corridor test scenarios",
      "Directional spatial audio alerts (forward / left / right / stop)",
    ],
    stack: [
      "Python",
      "FastAPI",
      "YOLOv5/v8",
      "MiDaS",
      "A* / Dijkstra",
      "DeepFace",
      "BLIP",
    ],
  },
  {
    id: "google-quantum",
    title: "Google Quantum AI (Spectrum Descent)",
    tagline: "Verifiable Quantum Circuit Compilation & Optimization Suite",
    category: "ML & Science",
    badge: "Kaggle",
    src: "/assets/projects-screenshots/google-quantum.webp",
    live: "https://google-quantum.vercel.app",
    github: "https://github.com/shreyanshcode-web/google-quantum",
    embeddable: true,
    summary:
      "Kaggle research notebooks and interactive NumPy/SciPy analyzer implementing Projected Spectrum Descent, DQI decoders, and constrained FeMoCo refits.",
    architecture:
      "Research Analyzer Web UI -> FastAPI -> NumPy/SciPy SyntheticSpectrumModel + 18-hash verifier + L-BFGS / conjugate-gradient refit scripts.",
    highlights: [
      "Two-window & 11-region DQI decoder experiments with salt audits",
      "Constrained FeMoCo Hamiltonian L-BFGS & conjugate-gradient refits",
      "18-source cryptographic hash & margin verification checks",
    ],
    stack: [
      "Python",
      "FastAPI",
      "NumPy",
      "SciPy",
      "Jupyter",
      "L-BFGS",
      "DQI Decoders",
    ],
  },
  {
    id: "stock-predictor",
    title: "StockApp & Predictor",
    tagline: "Java 21 Desktop Monitor & Quantitative Forecast API",
    category: "Full-Stack",
    src: "/assets/projects-screenshots/stock-predictor.webp",
    live: "https://stock-predictor-omega-umber.vercel.app",
    github: "https://github.com/shreyanshcode-web/stock-prodictor",
    embeddable: true,
    summary:
      "Dual equity analytics suite combining a Java 21 / JavaFX Yahoo Finance desktop client with a deterministic FastAPI EMA, 14-day RSI & volatility forecasting engine.",
    architecture:
      "Web Dashboard & JavaFX Desktop App (OOD) -> FastAPI quantitative forecast engine (EMA spans, RSI, drift, volatility multiplier cones).",
    highlights: [
      "Java 21 / JavaFX object-oriented desktop client (Gradle build)",
      "Deterministic multi-span EMA, 14-day RSI & volatility cone API",
      "Ticker catalog covering major indices and equities",
    ],
    stack: ["Java 21", "JavaFX", "Python", "FastAPI", "EMA / RSI", "REST"],
  },
  {
    id: "triveni-sansthan",
    title: "Triveni Sansthan NGO Platform",
    tagline: "Production NGO Web Portal & Rate-Limited Backend",
    category: "Full-Stack",
    src: "/assets/projects-screenshots/triveni-sansthan.webp",
    live: "https://triveni-sansthan-web.vercel.app",
    github: "https://github.com/shreyanshcode-web/ngo",
    embeddable: true,
    summary:
      "Live full-stack digital platform built for Triveni Sansthan NGO with smooth animated public pages, Supabase persistence, and rate-limited TypeScript Express API.",
    architecture:
      "Next.js (Framer Motion, Lenis, Tailwind CSS) -> TypeScript Express API -> Supabase SSR/Database + ioredis caching & express-validator.",
    highlights: [
      "Responsive public storytelling portal with Lenis smooth scroll",
      "Rate-limited & validated admin/volunteer endpoints",
      "Production Vercel deployment supporting ongoing NGO operations",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Framer Motion",
      "Lenis",
      "Express",
      "Supabase",
      "Redis",
    ],
  },
];

export default projects;
