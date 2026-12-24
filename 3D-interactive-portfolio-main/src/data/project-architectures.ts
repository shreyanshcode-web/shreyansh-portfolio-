export type ArchNodeKind =
  | "client"
  | "gateway"
  | "engine"
  | "ai"
  | "security"
  | "data"
  | "queue";

export type ArchNode = {
  id: string;
  label: string;
  tech: string;
  kind: ArchNodeKind;
  layer: 0 | 1 | 2 | 3; // 0=Client, 1=Gateway/Auth/Edge, 2=Core/AI/Security, 3=Data/Storage/Infra
  detail: string;
};

export type ArchEdge = {
  from: string;
  to: string;
  protocol?: string;
};

export type ProjectArchitecture = {
  title: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
};

export const PROJECT_ARCHITECTURES: Record<string, ProjectArchitecture> = {
  "ple-3d-studio": {
    title: "PLE-Graph-Harness & 3D Physics Studio Topology",
    nodes: [
      { id: "ui", label: "PLE 3D Studio", tech: "React · Three.js · cannon-es", kind: "client", layer: 0, detail: "Interactive Blender BMesh CAD modeling plane & 6-DOF Unreal Chaos physics viewport." },
      { id: "ws", label: "Protocol v1 Server", tech: "serve.py · WebSockets", kind: "gateway", layer: 1, detail: "Handles task, exec, read_file, write_file, http, cancel, usage & done frames." },
      { id: "mcp", label: "MCP Tool Router", tech: "Streamable HTTP · Sculta", kind: "engine", layer: 1, detail: "Connects local CAD/BIM tools and MCP servers while compacting oversized schemas." },
      { id: "agent", label: "Harness & GRPO RL", tech: "Python · Gemini/Claude", kind: "ai", layer: 2, detail: "Multi-step planner-verifier loop with Kaggle GRPO RL clash routing (0.00 -> 0.90)." },
      { id: "sec", label: "Zero-Trust Guard", tech: "AES-256-GCM · HKDF · Merkle", kind: "security", layer: 2, detail: "AEAD envelope encryption, path confinement, .env blocking & secret redaction." },
      { id: "graph", label: "Bitemporal Graph", tech: "NetworkX · Vector Store", kind: "data", layer: 3, detail: "Persistent engineering entity/revision graph preventing superseded-doc drift." },
      { id: "cache", label: "L1/L2 Cache", tech: "Redis · SQLite WAL", kind: "data", layer: 3, detail: "Encrypted two-tier fast cache paired with tamper-evident HMAC audit ledger." },
    ],
    edges: [
      { from: "ui", to: "ws", protocol: "WSS" },
      { from: "ws", to: "agent", protocol: "JSON-RPC" },
      { from: "ws", to: "mcp", protocol: "HTTP" },
      { from: "agent", to: "sec", protocol: "Guard" },
      { from: "agent", to: "graph", protocol: "Query" },
      { from: "sec", to: "cache", protocol: "AEAD" },
      { from: "mcp", to: "cache", protocol: "Artifacts" },
      { from: "graph", to: "cache", protocol: "Sync" },
    ],
  },
  "venture-iq": {
    title: "VentureIQ Risk Simulation & ML Architecture",
    nodes: [
      { id: "ui", label: "Founder Dashboard", tech: "Next.js · Radix UI", kind: "client", layer: 0, detail: "Capital runway charts, Monte Carlo views, risk overviews & startup report UI." },
      { id: "auth", label: "Auth & Sync", tech: "NextAuth · bcrypt · CORS", kind: "security", layer: 1, detail: "Authenticated session layer with password hashing and origin allowlisting." },
      { id: "api", label: "FastAPI Engine", tech: "FastAPI · Pydantic", kind: "gateway", layer: 1, detail: "Validates CSV uploads, SQL connections, simulation requests & run scheduling." },
      { id: "ml", label: "Risk Ensemble", tech: "XGBoost · LightGBM · CatBoost", kind: "ai", layer: 2, detail: "Multi-model tabular risk scoring and success probability estimation." },
      { id: "mc", label: "Monte Carlo Core", tech: "NumPy · SciPy · Pandas", kind: "engine", layer: 2, detail: "Stochastic financial simulation engine modeling runway & downside paths." },
      { id: "db", label: "Primary Store", tech: "Prisma · Drizzle · SQL", kind: "data", layer: 3, detail: "Stores projects, CSV rows, data source connections & analysis run history." },
    ],
    edges: [
      { from: "ui", to: "auth" },
      { from: "ui", to: "api", protocol: "REST" },
      { from: "auth", to: "db" },
      { from: "api", to: "ml" },
      { from: "api", to: "mc" },
      { from: "ml", to: "db" },
      { from: "mc", to: "db" },
    ],
  },
  "civic-pulse": {
    title: "CivicPulse AI Geospatial & RBAC Architecture",
    nodes: [
      { id: "web", label: "Policy Dashboard", tech: "Static Web UI", kind: "client", layer: 0, detail: "Map-driven analytics workspace for analysts, policymakers & administrators." },
      { id: "mob", label: "Citizen App", tech: "Expo · React Native", kind: "client", layer: 0, detail: "Multilingual audio, photo & GPS report submission with offline queueing." },
      { id: "api", label: "FastAPI + RBAC", tech: "PyJWT · Google Auth", kind: "security", layer: 1, detail: "Role-gated endpoints (Citizen/Analyst/Admin) verified in API_AUDIT.md." },
      { id: "nlp", label: "Local AI Pipeline", tech: "Whisper · Transformers", kind: "ai", layer: 2, detail: "Speech transcription, multilingual extraction & embedding generation." },
      { id: "q", label: "Task Queue", tech: "Celery · Redis", kind: "queue", layer: 2, detail: "Asynchronous background workers scoring hotspots & deduplicating reports." },
      { id: "pg", label: "Spatial + Vector DB", tech: "PostgreSQL · PostGIS · pgvector", kind: "data", layer: 3, detail: "Durable relational store with geographic indexing & semantic similarity search." },
      { id: "s3", label: "Object Store", tech: "MinIO (S3)", kind: "data", layer: 3, detail: "Stores uploaded citizen audio clips, photos & evidence attachments." },
    ],
    edges: [
      { from: "web", to: "api", protocol: "HTTPS" },
      { from: "mob", to: "api", protocol: "JWT" },
      { from: "api", to: "q", protocol: "Enqueue" },
      { from: "api", to: "s3", protocol: "Media" },
      { from: "q", to: "nlp" },
      { from: "nlp", to: "pg", protocol: "Vectors" },
      { from: "api", to: "pg", protocol: "SQL" },
    ],
  },
  viraasat: {
    title: "Viraasat AI Marketplace Architecture",
    nodes: [
      { id: "pwa", label: "Artisan PWA", tech: "Next.js 16 · React 19", kind: "client", layer: 0, detail: "Installable storefront with wishlist sync, creator stories & voice listing." },
      { id: "auth", label: "Clerk + Rules", tech: "Clerk JWT · XFO SAMEORIGIN", kind: "security", layer: 1, detail: "Session JWT verification bridged between Next.js and FastAPI backend." },
      { id: "api", label: "FastAPI Core", tech: "Python 3.12 · slowapi", kind: "gateway", layer: 1, detail: "Rate-limited AI orchestration & Razorpay HMAC-verified webhook handler." },
      { id: "ai", label: "GenAI Pipeline", tech: "Gemini · Vision · STT", kind: "ai", layer: 2, detail: "Studio photo enhancement, multilingual voice-to-text & SEO narratives." },
      { id: "ml", label: "Pricing & Fraud", tech: "Scikit-learn · NetworkX", kind: "ai", layer: 2, detail: "Fair pricing, demand forecasting, fraud anomaly detection & GI-tag graph." },
      { id: "fb", label: "Firestore + Storage", tech: "Firebase", kind: "data", layer: 3, detail: "Users, listings, orders, KYC documents & security-rule guarded media." },
      { id: "ledger", label: "Provenance Ledger", tech: "SQLite PoW Chain", kind: "data", layer: 3, detail: "Immutable authenticity certificates & cultural knowledge-graph cache." },
    ],
    edges: [
      { from: "pwa", to: "auth" },
      { from: "auth", to: "api", protocol: "JWT" },
      { from: "api", to: "ai" },
      { from: "api", to: "ml" },
      { from: "ai", to: "fb" },
      { from: "ml", to: "ledger" },
      { from: "api", to: "fb" },
    ],
  },
  "opti-doc": {
    title: "OptiDock AI 5-Crate Rust Agent Architecture",
    nodes: [
      { id: "cli", label: "optidock-cli", tech: "Rust Terminal UX", kind: "client", layer: 0, detail: "Commands: init, analyze, optimize, benchmark, deploy, monitor, doctor." },
      { id: "scan", label: "optidock-analyzer", tech: "Context & Rule Engine", kind: "security", layer: 1, detail: "Scans repos & detects Dockerfile anti-patterns (root user, unpinned base)." },
      { id: "core", label: "optidock-core", tech: "Domain Types", kind: "engine", layer: 1, detail: "Shared contracts, telemetry schemas & policy evaluation state." },
      { id: "agent", label: "optidock-agent", tech: "OpenAI · Claude · Gemini · Ollama", kind: "ai", layer: 2, detail: "Multi-provider autonomous optimizer rewriting leaner multi-stage Dockerfiles." },
      { id: "run", label: "optidock-runner", tech: "Docker Build & Bench", kind: "engine", layer: 2, detail: "Concurrent image builds, baseline-vs-optimized benchmarking & rollback deploy." },
      { id: "supa", label: "Supabase Context", tech: "Auth & Chat Memory", kind: "data", layer: 3, detail: "Operator authentication & persisted optidock_chat_context history." },
    ],
    edges: [
      { from: "cli", to: "scan" },
      { from: "cli", to: "core" },
      { from: "scan", to: "agent" },
      { from: "core", to: "agent" },
      { from: "agent", to: "run", protocol: "Dockerfile" },
      { from: "run", to: "supa", protocol: "Metrics" },
      { from: "agent", to: "supa", protocol: "Context" },
    ],
  },
  "agent-users": {
    title: "Agent User Knowledge-Graph Simulation Architecture",
    nodes: [
      { id: "ui", label: "Graph Studio", tech: "Vue 3 · D3.js · OGL", kind: "client", layer: 0, detail: "Interactive force-directed WebGL knowledge graph & scenario report explorer." },
      { id: "api", label: "Flask API", tech: "Flask · Gunicorn", kind: "gateway", layer: 1, detail: "Manages document upload, extraction pipelines & simulation lifecycle." },
      { id: "pdf", label: "Doc Parser", tech: "PyMuPDF", kind: "engine", layer: 2, detail: "Extracts clean text, structure & candidate entities from PDF/text files." },
      { id: "sim", label: "Multi-Agent Sim", tech: "CAMEL-AI · OASIS", kind: "ai", layer: 2, detail: "Simulates agent interactions across social environments & generates reports." },
      { id: "zep", label: "Zep Cloud Graph", tech: "Knowledge Graph", kind: "data", layer: 3, detail: "Stores extracted entities, temporal edges & episodic agent memories." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "REST" },
      { from: "api", to: "pdf" },
      { from: "pdf", to: "zep", protocol: "Triples" },
      { from: "api", to: "sim" },
      { from: "sim", to: "zep", protocol: "Memory" },
      { from: "zep", to: "ui", protocol: "Graph JSON" },
    ],
  },
  "proact-agent-jinx": {
    title: "Jinx Autonomous Sandboxed Coding Agent",
    nodes: [
      { id: "ui", label: "Ops Web Console", tech: "HTML/JS Console", kind: "client", layer: 0, detail: "Task submission, trace inspection & live agent output monitoring." },
      { id: "api", label: "FastAPI Server", tech: "backend/api_server.py", kind: "gateway", layer: 1, detail: "Exposes autonomous loop control & structured error envelopes." },
      { id: "orch", label: "Jinx Orchestrator", tech: "Gemini · OpenAI", kind: "ai", layer: 2, detail: "Iterative plan-code-verify loop with retry/timeout wrappers & autotuning." },
      { id: "exec", label: "Sandbox Runner", tech: "exec_service.py", kind: "security", layer: 2, detail: "Isolated code execution boundary with structured log/error capture." },
      { id: "emb", label: "Snippet Cache", tech: "Embeddings · LRU/TTL", kind: "data", layer: 3, detail: "Evergreen facts + rolling context with file-watcher invalidation." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "HTTP" },
      { from: "api", to: "orch" },
      { from: "orch", to: "exec", protocol: "Run" },
      { from: "orch", to: "emb", protocol: "RAG" },
      { from: "exec", to: "emb", protocol: "Logs" },
    ],
  },
  "evo-ai-wallet": {
    title: "Evo AI Wallet Crypto Proxy & Analytics",
    nodes: [
      { id: "ui", label: "Wallet Dashboard", tech: "React · Vite · Radix UI", kind: "client", layer: 0, detail: "Live coin feed, portfolio tracking, smart alerts & AI insight cards." },
      { id: "proxy", label: "Express Proxy", tech: "Node.js · CORS", kind: "security", layer: 1, detail: "Hides upstream API credentials from browser bundles & normalizes errors." },
      { id: "ai", label: "AI Coin Analyzer", tech: "Groq / Gork API", kind: "ai", layer: 2, detail: "Generates trend evaluation & coin risk/opportunity commentary." },
      { id: "feeds", label: "Market Feeds", tech: "CoinMarketCap · CryptoNewz", kind: "data", layer: 3, detail: "Supplies real-time rankings, prices, historical series & news sentiment." },
    ],
    edges: [
      { from: "ui", to: "proxy", protocol: "REST" },
      { from: "proxy", to: "ai" },
      { from: "proxy", to: "feeds" },
      { from: "feeds", to: "ai" },
    ],
  },
  "carbon-predictor": {
    title: "GreenMind AI 5-Service Gateway Architecture",
    nodes: [
      { id: "ui", label: "Digital Twin UI", tech: "HTML · CSS · JS", kind: "client", layer: 0, detail: "Mobility, Energy, Food & Waste dashboards + What-If simulator." },
      { id: "gw", label: "API Gateway", tech: "Express · Headers · Limits", kind: "gateway", layer: 1, detail: "Security headers, compression & centralized rate limiting." },
      { id: "usr", label: "User Service", tech: "PBKDF2-SHA512 Auth", kind: "security", layer: 2, detail: "Salted password hashing, timingSafeEqual check & profile sanitization." },
      { id: "ml", label: "Carbon + ML", tech: "carbon-engine · ml-predictor", kind: "ai", layer: 2, detail: "Scores category emissions and forecasts future carbon trajectories." },
      { id: "gem", label: "Gemini Coach", tech: "Recommendation & Chat", kind: "ai", layer: 2, detail: "Personalized reduction plans & conversational Q&A." },
      { id: "store", label: "Activity Store", tech: "JSON / Cloud Ready", kind: "data", layer: 3, detail: "Persists logs, Digital Twin scores & badge state." },
    ],
    edges: [
      { from: "ui", to: "gw", protocol: "REST" },
      { from: "gw", to: "usr" },
      { from: "gw", to: "ml" },
      { from: "gw", to: "gem" },
      { from: "usr", to: "store" },
      { from: "ml", to: "store" },
      { from: "gem", to: "store" },
    ],
  },
  "ecogrid-sentinel": {
    title: "EcoGrid Sentinel (SIH1379) Geospatial Pipeline",
    nodes: [
      { id: "map", label: "Leaflet GIS UI", tech: "React · react-leaflet", kind: "client", layer: 0, detail: "Interactive India 220 kV+ corridor risk map with tower/line overlays." },
      { id: "api", label: "FastAPI GIS API", tech: "FastAPI · Pydantic", kind: "gateway", layer: 1, detail: "Serves GeoJSON corridor risk layers & observation metadata." },
      { id: "geo", label: "8-Stage Pipeline", tech: "GeoPandas · Rasterio · Shapely", kind: "engine", layer: 2, detail: "Ingests 10m Sentinel-2 imagery & computes NDVI vegetation buffers." },
      { id: "ml", label: "Risk Classifier", tech: "Scikit-learn · joblib", kind: "ai", layer: 2, detail: "Trained across 1,659 labeled observations on 379 transmission lines." },
      { id: "data", label: "GeoJSON / STAC", tech: "Sentinel-2 · GatiShakti", kind: "data", layer: 3, detail: "Transmissions shapefiles, NDVI rasters & precomputed corridor datasets." },
    ],
    edges: [
      { from: "map", to: "api", protocol: "GeoJSON" },
      { from: "api", to: "ml" },
      { from: "data", to: "geo", protocol: "STAC" },
      { from: "geo", to: "ml" },
      { from: "ml", to: "api" },
    ],
  },
  "elec-know": {
    title: "ELEC-KNOW Hardened Civic AI Architecture",
    nodes: [
      { id: "ui", label: "Multilingual UI", tech: "React 19 · TypeScript", kind: "client", layer: 0, detail: "12+ regional Indian language election education interface & OAuth." },
      { id: "sec", label: "Security Layer", tech: "Helmet · CORS · Rate Limit", kind: "security", layer: 1, detail: "OWASP headers, origin allowlist, Secret Manager & 23/23 Jest checks." },
      { id: "orch", label: "Election Orchestrator", tech: "Express · Kafka Hooks", kind: "engine", layer: 2, detail: "Coordinates official election/data.gov adapters & query workers." },
      { id: "ai", label: "Gemini Advisor", tech: "@google/genai", kind: "ai", layer: 2, detail: "Neutral, accessible democratic guidance with query validation." },
      { id: "pg", label: "PostgreSQL", tech: "Users · Sessions · Queries", kind: "data", layer: 3, detail: "Relational schema with 5 SQL migrations & seeded election topics." },
      { id: "rd", label: "Redis Cache", tech: "OAuth State · TTL", kind: "data", layer: 3, detail: "Fast response caching & 10-minute OAuth state storage." },
    ],
    edges: [
      { from: "ui", to: "sec", protocol: "HTTPS" },
      { from: "sec", to: "orch" },
      { from: "orch", to: "ai" },
      { from: "orch", to: "pg" },
      { from: "orch", to: "rd" },
      { from: "sec", to: "rd", protocol: "Limits" },
    ],
  },
  "croud-manager": {
    title: "SV-Companion Real-Time Venue Streaming",
    nodes: [
      { id: "pwa", label: "Attendee PWA", tech: "React · Vite · Recharts", kind: "client", layer: 0, detail: "5-tab mobile companion: Home, AI Chat, Navigate, Food & Exit Planner." },
      { id: "ws", label: "WS + REST Server", tech: "Express · express-ws", kind: "gateway", layer: 1, detail: "Pushes 3-second venue telemetry streams & serves /api/advice." },
      { id: "bus", label: "Event Streaming", tech: "KafkaJS · Pub/Sub · Redis", kind: "queue", layer: 2, detail: "Decouples live gate, parking & concession pressure telemetry." },
      { id: "ai", label: "Crowd AI Advisor", tech: "Gemini · Pressure ML", kind: "ai", layer: 2, detail: "Injects live venue state into Gemini for beat-the-rush guidance." },
      { id: "db", label: "Cloud Analytics", tech: "BigQuery · Firestore", kind: "data", layer: 3, detail: "Stores historical wait patterns, hotspots & venue configs." },
    ],
    edges: [
      { from: "pwa", to: "ws", protocol: "WS 3s" },
      { from: "ws", to: "bus" },
      { from: "bus", to: "ai" },
      { from: "ws", to: "ai" },
      { from: "bus", to: "db" },
    ],
  },
  "job-shorter": {
    title: "Job Shorter Matching & Skill-Graph Pipeline",
    nodes: [
      { id: "ui", label: "Recruiter Portal", tech: "Next.js 15 · React 19", kind: "client", layer: 0, detail: "JD entry, ranked candidate shortlist cards & follow-up copilot chat." },
      { id: "api", label: "FastAPI Engine", tech: "Pydantic · Uvicorn", kind: "gateway", layer: 1, detail: "Extracts structured hiring blueprints & validates ranking payloads." },
      { id: "rank", label: "Similarity Ranker", tech: "Hashed Embed · Cosine", kind: "ai", layer: 2, detail: "Deterministic embeddings + multi-factor weighted scoring & explanations." },
      { id: "sg", label: "Skill Graph", tech: "Graph Expansion", kind: "data", layer: 3, detail: "Expands related competencies; Compose ready for Qdrant, Neo4j & PG." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "REST" },
      { from: "api", to: "rank" },
      { from: "rank", to: "sg" },
      { from: "sg", to: "api", protocol: "Explain" },
    ],
  },
  "research-blogs": {
    title: "Research Blogs Publishing & Moderation Stack",
    nodes: [
      { id: "ui", label: "Creator Frontend", tech: "React · BlockNote · Three.js", kind: "client", layer: 0, detail: "Rich story editor, drafts, creator analytics & GSAP/WebGL visuals." },
      { id: "auth", label: "Clerk JWT Gate", tech: "Clerk · PyJWT", kind: "security", layer: 1, detail: "Handles creator sign-in, session tokens & protected draft routes." },
      { id: "api", label: "FastAPI Backend", tech: "SQLAlchemy · aiosqlite", kind: "engine", layer: 2, detail: "Timeline feed, search, follows, story CRUD & analytics APIs." },
      { id: "mod", label: "Content ML", tech: "Scikit-learn · Gemini", kind: "ai", layer: 2, detail: "Automated moderation, profanity checks & recommendation signals." },
      { id: "db", label: "SQLite + Redis", tech: "Kafka Hooks", kind: "data", layer: 3, detail: "WAL blog/ML training stores paired with timeline caching hooks." },
    ],
    edges: [
      { from: "ui", to: "auth" },
      { from: "auth", to: "api", protocol: "JWT" },
      { from: "api", to: "mod" },
      { from: "api", to: "db" },
      { from: "mod", to: "db" },
    ],
  },
  "new-agent-os": {
    title: "WorkOS AI 10-Layer Go/gRPC Multi-Agent OS",
    nodes: [
      { id: "ui", label: "Command Center", tech: "Dependency-Free Web UI", kind: "client", layer: 0, detail: "Submit high-level objectives & monitor cross-agent progress live." },
      { id: "exec", label: "Executive Planner", tech: "Go Orchestrator · gRPC", kind: "gateway", layer: 1, detail: "Decomposes goals into subtasks, priorities & dependency graphs." },
      { id: "bus", label: "Event Bus", tech: "Redis · K8s Ready", kind: "queue", layer: 2, detail: "Coordinates asynchronous status updates & conflict resolution." },
      { id: "agents", label: "Domain Agents", tech: "HR · Sales · Dev · Mktg", kind: "ai", layer: 2, detail: "Go + Python specialized worker agents automating enterprise tasks." },
      { id: "mem", label: "Enterprise Memory", tech: "Docs · CRM · GitHub", kind: "data", layer: 3, detail: "Shared knowledge base feeding continuous learning feedback." },
    ],
    edges: [
      { from: "ui", to: "exec", protocol: "REST/WS" },
      { from: "exec", to: "bus", protocol: "gRPC" },
      { from: "bus", to: "agents" },
      { from: "agents", to: "mem" },
      { from: "mem", to: "exec" },
    ],
  },
  "free-claude": {
    title: "OpenRouter Proxy (/v1/messages Adapter)",
    nodes: [
      { id: "cli", label: "Claude Code / UI", tech: "CLI · Web Console", kind: "client", layer: 0, detail: "Sends Anthropic-format messages or runtime `model <name>` commands." },
      { id: "gw", label: "Express Adapter", tech: "POST /v1/messages", kind: "gateway", layer: 1, detail: "Translates Anthropic payloads & normalizes OpenRouter responses." },
      { id: "or", label: "OpenRouter Hub", tech: "Multi-Model Routing", kind: "ai", layer: 2, detail: "Routes requests across free & frontier LLMs (Qwen, Llama, etc.)." },
      { id: "log", label: "Session State", tech: "Active Model Memory", kind: "data", layer: 3, detail: "Tracks dynamic per-session model selection & health metrics." },
    ],
    edges: [
      { from: "cli", to: "gw", protocol: "Anthropic" },
      { from: "gw", to: "or", protocol: "OpenAI API" },
      { from: "gw", to: "log" },
    ],
  },
  "ml-heart-health": {
    title: "Heart Failure Risk Prediction Service",
    nodes: [
      { id: "ui", label: "Clinical Web UI", tech: "HTML · CSS · JS", kind: "client", layer: 0, detail: "Collects 12 clinical features with medical reference ranges." },
      { id: "api", label: "FastAPI Validator", tech: "Pydantic Field Bounds", kind: "gateway", layer: 1, detail: "Strictly validates age, EF, serum creatinine, sodium, CPK & more." },
      { id: "rf", label: "RandomForest", tech: "Scikit-learn · 100 Trees", kind: "ai", layer: 2, detail: "Runs cross-version smoke check & returns calibrated risk probabilities." },
      { id: "pkl", label: "Model + CSV Store", tech: "joblib · Fallback Train", kind: "data", layer: 3, detail: "Loads heart_failure_model.pkl or retrains cleanly from CSV." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "JSON" },
      { from: "api", to: "rf" },
      { from: "pkl", to: "rf", protocol: "Fallback" },
    ],
  },
  "yolo-project": {
    title: "PathFinder Vision Assistive Navigation Pipeline",
    nodes: [
      { id: "ui", label: "Web / PyQt5 GUI", tech: "Console · Audio Out", kind: "client", layer: 0, detail: "Interactive scene planner with directional ElevenLabs audio alerts." },
      { id: "api", label: "FastAPI Planner", tech: "api_server.py", kind: "gateway", layer: 1, detail: "Orchestrates preset scenes, clearance margins & route responses." },
      { id: "cv", label: "Vision + Depth", tech: "YOLOv5/v8 · MiDaS · BLIP", kind: "ai", layer: 2, detail: "Detects obstacles, monocular closeness & optional DeepFace cues." },
      { id: "algo", label: "A* / Dijkstra", tech: "heapq Priority Queue", kind: "engine", layer: 2, detail: "Computes collision-free shortest path across occupancy grid." },
      { id: "aud", label: "Spatial Audio", tech: "ElevenLabs · .sofa", kind: "data", layer: 3, detail: "Maps path headings to forward, left, right & stop cues." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "REST" },
      { from: "api", to: "cv" },
      { from: "cv", to: "algo", protocol: "BBoxes+Depth" },
      { from: "algo", to: "aud", protocol: "Heading" },
    ],
  },
  "google-quantum": {
    title: "Google Quantum AI Circuit Compilation Engine",
    nodes: [
      { id: "ui", label: "Spectrum Analyzer", tech: "Web Dashboard", kind: "client", layer: 0, detail: "Visualizes published leaderboard runs & interactive descent trials." },
      { id: "api", label: "FastAPI Server", tech: "api_server.py", kind: "gateway", layer: 1, detail: "Exposes experiment manifests & synthetic spectrum parameters." },
      { id: "opt", label: "Optimization Core", tech: "L-BFGS · CG · NumPy/SciPy", kind: "ai", layer: 2, detail: "Projected Spectrum Descent & constrained FeMoCo Hamiltonian refits." },
      { id: "ver", label: "Hash Verifier", tech: "18-Source Check · DQI", kind: "security", layer: 2, detail: "Audits two-window/11-region DQI decoders & exact error margins." },
      { id: "nb", label: "Research Artifacts", tech: "Notebooks · Manifests", kind: "data", layer: 3, detail: "Tracked December 2026 competition submissions & audit logs." },
    ],
    edges: [
      { from: "ui", to: "api", protocol: "REST" },
      { from: "api", to: "opt" },
      { from: "opt", to: "ver" },
      { from: "ver", to: "nb" },
    ],
  },
  "stock-predictor": {
    title: "StockApp (JavaFX) & Quantitative Forecast API",
    nodes: [
      { id: "desk", label: "JavaFX Desktop", tech: "Java 21 · Gradle (OOD)", kind: "client", layer: 0, detail: "Native desktop client displaying live Yahoo Finance market quotes." },
      { id: "web", label: "Web Dashboard", tech: "HTML · JS Charts", kind: "client", layer: 0, detail: "Browser forecast simulator for indices & equity tickers." },
      { id: "api", label: "FastAPI Engine", tech: "backend/main.py", kind: "gateway", layer: 1, detail: "Validates horizon, lookback & volatility multiplier requests." },
      { id: "quant", label: "Quant Forecaster", tech: "EMA · 14d RSI · Drift", kind: "ai", layer: 2, detail: "Deterministic quantitative series generator & volatility cone math." },
      { id: "cat", label: "Ticker Catalog", tech: "SHA-256 Seed Profiles", kind: "data", layer: 3, detail: "Dow, SPY, AAPL, MSFT, NVDA, GOOGL, AMZN, TSLA metadata." },
    ],
    edges: [
      { from: "desk", to: "cat", protocol: "Yahoo/API" },
      { from: "web", to: "api", protocol: "REST" },
      { from: "api", to: "quant" },
      { from: "quant", to: "cat" },
    ],
  },
  "triveni-sansthan": {
    title: "Triveni Sansthan NGO Platform Architecture",
    nodes: [
      { id: "ui", label: "Public NGO Portal", tech: "Next.js · Framer · Lenis", kind: "client", layer: 0, detail: "Animated storytelling, campaigns, gallery & donation info views." },
      { id: "sec", label: "Express Middleware", tech: "CORS · Rate Limit · Validator", kind: "security", layer: 1, detail: "Request validation, origin controls & admin endpoint protection." },
      { id: "api", label: "TypeScript API", tech: "Express · Morgan", kind: "engine", layer: 2, detail: "Handles volunteer workflows, CMS updates & health monitoring." },
      { id: "supa", label: "Supabase DB", tech: "PostgreSQL · SSR", kind: "data", layer: 3, detail: "Durable cloud database & storage backing live NGO content." },
      { id: "rd", label: "Redis Cache", tech: "ioredis · node-cache", kind: "data", layer: 3, detail: "Low-latency response caching reducing database read pressure." },
    ],
    edges: [
      { from: "ui", to: "sec", protocol: "HTTPS" },
      { from: "sec", to: "api" },
      { from: "api", to: "supa", protocol: "SQL" },
      { from: "api", to: "rd", protocol: "Cache" },
    ],
  },
};
