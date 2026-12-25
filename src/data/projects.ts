import type { ProjectCaseStudy } from "@/types/portfolio";

/**
 * Centralized project showcase & case study configuration.
 * - Only verified GitHub repository URLs and verified working live URLs are linked.
 * - Only genuinely captured application screenshots are referenced in `screenshots`.
 * - AgentOS is maintained strictly as an "In Development" project with explicit
 *   "Design Concept" labeling and proposed stack transparency.
 */
export const projectsData: ProjectCaseStudy[] = [
  {
    id: "atmos-ai",
    slug: "atmos-ai",
    number: "01",
    name: "ATMOS AI",
    tagline: "AI-Powered Weather Intelligence Platform",
    category: "AI & Meteorological Platform",
    status: "Deployed Live",
    hasAuthenticScreenshots: true,
    year: "2025",
    role: "Full-Stack Developer & UI/UX Designer",
    theme: {
      bgPrimary: "#DDEBFA",
      bgSecondary: "#BFD9F5",
      accent: "#3B82F6",
      darkSurface: false,
      urlLabel: "atmos-ai-india.vercel.app",
    },
    shortDescription:
      "An intelligent weather forecasting platform that combines real-time atmospheric data, machine learning and geographical visualization to provide meaningful weather insights.",
    mockupType: "atmos",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Vercel Serverless",
      "Leaflet",
      "Python ML",
    ],
    githubUrl: null,
    liveDemoUrl: "https://atmos-ai-india.vercel.app/",
    screenshots: {
      cover: "/projects/atmos-ai/cover.webp",
      desktop: "/projects/atmos-ai/dashboard.webp",
      mobile: "/projects/atmos-ai/mobile.webp",
      gallery: [
        {
          src: "/projects/atmos-ai/dashboard.webp",
          title: "Weather Overview Dashboard",
          caption:
            "Live Ankola, Karnataka conditions with daylight arc, humidity, wind, pressure, and 15-day outlook.",
          device: "desktop",
          layout: "full",
        },
        {
          src: "/projects/atmos-ai/forecast.webp",
          title: "15-Day Temperature & Weather Forecast",
          caption:
            "Multi-day high/low temperature outlook, precipitation probabilities, and Hourly / Graph / Table views.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/atmos-ai/rainfall.webp",
          title: "ML Rainfall Prediction Engine",
          caption:
            "Next-day rainfall occurrence and accumulation model trained on 2,035,582 NASA POWER sequences (india-five-year-v2).",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/atmos-ai/weather-map.webp",
          title: "Interactive Regional Weather Map",
          caption:
            "Leaflet + OpenStreetMap view comparing live temperature, rainfall, and wind markers across coastal Karnataka.",
          device: "desktop",
          layout: "overlap",
        },
        {
          src: "/projects/atmos-ai/analytics.webp",
          title: "Intelligence Space & Model Evaluation",
          caption:
            "Benchmark table comparing Brier score (0.099 vs 0.145 persistence) and MAE across 407,340 test grid days.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/atmos-ai/agriculture.webp",
          title: "Agricultural Weather Assistance",
          caption:
            "Crop-specific planning (Paddy outlook) combining daily rainfall, reference ET₀, and irrigation guidance.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/atmos-ai/marine.webp",
          title: "Marine Weather & Sea State",
          caption:
            "Open-Meteo Marine telemetry showing wave height, swell direction/period, and sea surface temperature.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/atmos-ai/mobile.webp",
          title: "Mobile Responsive Dashboard",
          caption: "390×844 mobile viewport preserving daylight arc, metrics, and 15-day list.",
          device: "mobile",
          layout: "comparison",
        },
      ],
    },
    features: [
      {
        number: "01",
        title: "Live Weather Overview & 15-Day Forecast",
        description:
          "Displays current temperature, daylight arc from sunrise to sunset, humidity, wind speed, barometric pressure, and 15-day daily min/max curves sourced from Open-Meteo.",
        tech: ["React", "TypeScript", "Open-Meteo API"],
        screenshotSrc: "/projects/atmos-ai/dashboard.webp",
        screenshotAlt: "ATMOS AI live weather overview dashboard",
        implemented: true,
      },
      {
        number: "02",
        title: "Dual-Model Rainfall & Temperature Prediction",
        description:
          "Evaluates exported JSON weather models (india-five-year-v2 and coastal-v1) inside the Vercel Node serverless function with automatic Open-Meteo inputs or December 2025 NASA POWER replay.",
        tech: ["Node.js", "Python ML", "NASA POWER"],
        screenshotSrc: "/projects/atmos-ai/rainfall.webp",
        screenshotAlt: "ATMOS AI rainfall prediction interface",
        implemented: true,
      },
      {
        number: "03",
        title: "Interactive Leaflet Weather Map",
        description:
          "Interactive map plotting nearby Indian weather stations with instant toggling across Temperature, Rainfall, and Wind layers.",
        tech: ["Leaflet", "OpenStreetMap", "TypeScript"],
        screenshotSrc: "/projects/atmos-ai/weather-map.webp",
        screenshotAlt: "ATMOS AI interactive weather map",
        implemented: true,
      },
      {
        number: "04",
        title: "Agriculture & Marine Field Services",
        description:
          "Dedicated agricultural crop outlook (ET₀, irrigation threshold, sowing window) and coastal marine sea-state charts (wave height, swell period, sea surface temperature).",
        tech: ["Open-Meteo Marine", "React Charts"],
        screenshotSrc: "/projects/atmos-ai/marine.webp",
        screenshotAlt: "ATMOS AI marine weather chart",
        implemented: true,
      },
    ],
    implementedFeatures: [
      "Live weather dashboard with 15-day Open-Meteo outlook",
      "ML rainfall & temperature prediction (india-five-year-v2 & coastal-v1)",
      "Interactive Leaflet weather map with temperature/rainfall/wind pins",
      "Agricultural crop outlook and coastal marine sea-state modules",
      "Mobile responsive layout with browser-local saved places",
    ],
    plannedFeatures: [
      "Cloud-synced user alerts and multi-device saved location profiles",
      "Automated periodic retraining scripts for post-2025 seasonal records",
    ],
    overview:
      "ATMOS AI is a meteorological web platform engineered for Indian cities and coastal Karnataka. It pairs real-time Open-Meteo feeds with trained national and regional models exported directly to a lightweight Node serverless runtime.",
    problemStatement:
      "Consumer weather sites mix noisy ads with generic forecasts and rarely offer localized agricultural ET₀ cues, marine swell telemetry, or transparent model error benchmarks.",
    proposedSolution:
      "Build a single calm workspace combining live conditions, interactive Leaflet station maps, agriculture/marine advisories, and transparent ML predictions verifiable against historical NASA POWER replays.",
    targetUsers: [
      "Coastal residents and small marine operators tracking wave and swell flags",
      "Farmers checking daily rainfall, humidity, and reference ET₀ irrigation cues",
      "Developers and researchers inspecting national vs. coastal forecast accuracy",
    ],
    architecture: {
      summary:
        "Static React SPA paired with a serverless Node inference function (api/atmos.mjs) evaluating exported model weights against live Open-Meteo and archived NASA POWER data.",
      nodes: [
        {
          id: "ui",
          label: "React + TypeScript SPA",
          layer: "Client",
          summary:
            "Renders Dashboard, Forecast, Leaflet Map, Intelligence Space, Agriculture, Marine, and localStorage saved places.",
          technologies: ["React", "TypeScript", "Leaflet"],
        },
        {
          id: "api",
          label: "Vercel Node Function",
          layer: "API",
          summary:
            "api/atmos.mjs rewrites /api/v1/* endpoints, validates coordinates, and invokes weather.mjs.",
          technologies: ["Node.js", "Vercel Functions"],
        },
        {
          id: "ml",
          label: "Dual ML Inference",
          layer: "Intelligence",
          summary:
            "Evaluates india-five-year-v2 (1,116 NASA POWER grid cells) and coastal-v1 JSON model weights.",
          technologies: ["Python ML", "JSON Weights"],
        },
        {
          id: "external",
          label: "Open-Meteo & Replay",
          layer: "External",
          summary:
            "Fetches live UTC/local weather and marine forecasts, falling back cleanly to archived replay inputs.",
          technologies: ["Open-Meteo", "NASA POWER"],
        },
      ],
      edges: [
        { from: "ui", to: "api", protocol: "HTTPS / JSON" },
        { from: "api", to: "ml", protocol: "In-process Call" },
        { from: "api", to: "external", protocol: "Upstream Fetch" },
      ],
      frontend: [
        "React + TypeScript SPA with dedicated routes for Dashboard, Forecast, Map, Intelligence Space, Agriculture, and Marine",
        "Client-side localStorage persistence for saved places, browser alerts, and recent prediction runs",
      ],
      backend: [
        "Zero-Python runtime on Vercel: trained model parameters exported to compressed lib/weather.mjs",
        "Endpoints for location search, national evaluation metrics, and live/replay predictions",
      ],
      database: [
        "Public Vercel edition stores user preferences in browser localStorage; desktop edition uses SQLite (drizzle/0000_shallow_supernaut.sql)",
      ],
      apiWorkflow: [
        "User searches an Indian place or selects Ankola on the dashboard/map",
        "Client sends POST /api/v1/ml/predict/rainfall or /temperature with coordinates",
        "Server fetches recent completed UTC/local days from Open-Meteo (or NASA POWER replay)",
        "Exported model evaluates probability/amount and returns prediction + benchmark metrics",
      ],
    },
    journey: {
      planning:
        "Scoped two forecast horizons: a national 1,116-cell India model trained on 2021–2025 NASA POWER CSVs and a coastal Karnataka marine/agricultural module.",
      uiDecisions:
        "Chose high-contrast dark telemetry cards paired with subtle sea imagery and crisp tabular typography so dense numbers remain scannable.",
      frontendImpl:
        "Built modular React views with Leaflet interactive markers and responsive layouts tested across 1440×900 desktop and 390×844 mobile.",
      backendIntegration:
        "Compiled trained Python model outputs into a self-contained Node ESM module (lib/weather.mjs) so serverless functions run without Python.",
      testingAndDeployment:
        "Verified routes (/dashboard, /rainfall, /map, /alerts), India location search, and replay predictions via an automated Node assertion script (verify.mjs).",
    },
    challenges: [
      "Running trained weather ML inference in Node serverless without heavy Python container cold starts.",
      "Handling missing live provider days gracefully without breaking forecast charts.",
    ],
    solutionsImplemented: [
      "Exported trained model weights into lib/weather.mjs for instant Node.js evaluation.",
      "Added explicit December 2025 NASA POWER replay mode and clear 'Cached' vs 'Live' data badges.",
    ],
    lessonsLearned: [
      "Transparently labeling cached vs. live telemetry builds user trust during upstream outages.",
      "Exporting lightweight inference math to Node makes deployment dramatically simpler.",
    ],
    futureImprovements: [
      "Publish a public GitHub repository for ATMOS AI.",
      "Add optional cloud account sync for multi-device saved places.",
    ],
  },
  {
    id: "flora-ai",
    slug: "flora-ai",
    number: "02",
    name: "FLORAai",
    tagline: "AI-Powered Botanical Diagnostics Platform",
    category: "Computer Vision & Plant Health",
    status: "Deployed Live",
    hasAuthenticScreenshots: true,
    year: "2025",
    role: "Full-Stack Developer & UI/UX Designer",
    theme: {
      bgPrimary: "#E5EDDF",
      bgSecondary: "#C8DBC1",
      accent: "#2E6F40",
      darkSurface: false,
      urlLabel: "amrutproject.vercel.app",
    },
    shortDescription:
      "An AI-powered plant health platform designed to help farmers and home gardeners identify plant diseases and explore appropriate treatment recommendations.",
    mockupType: "flora",
    techStack: ["React", "Tailwind CSS", "Radix UI", "FastAPI", "MongoDB", "Gemini Vision", "JWT"],
    githubUrl: "https://github.com/AMRUTACHARI/Amrutproject",
    liveDemoUrl: "https://amrutproject.vercel.app/",
    screenshots: {
      cover: "/projects/flora-ai/cover.webp",
      desktop: "/projects/flora-ai/dashboard.webp",
      mobile: "/projects/flora-ai/mobile.webp",
      gallery: [
        {
          src: "/projects/flora-ai/cover.webp",
          title: "FLORAai Editorial Landing Page",
          caption:
            "Public landing page introducing instant AI checks for Indian subcontinent plants, palms, and spices.",
          device: "desktop",
          layout: "full",
        },
        {
          src: "/projects/flora-ai/dashboard.webp",
          title: "Diagnostic Workspace & Photo Upload",
          caption:
            "Protected dashboard with plant preset selector, photo preview, and recent scans feed.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/flora-ai/camera.webp",
          title: "Live Camera Viewfinder Modal",
          caption:
            "In-browser camera capture flow with framing tips for bright daylight and under-leaf inspection.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/flora-ai/scanner.webp",
          title: "Active AI Plant Health Check",
          caption:
            "Completed Coconut Palm (Tengina Mara / Nariyal) diagnostic scan showing 95/100 health score.",
          device: "desktop",
          layout: "overlap",
        },
        {
          src: "/projects/flora-ai/results.webp",
          title: "Detailed Report & Regional Context",
          caption:
            "Report view with Kannada nickname, scientific name, optimal vigor ring, and cultural/economic uses.",
          device: "desktop",
          layout: "full",
        },
        {
          src: "/projects/flora-ai/history.webp",
          title: "Scan History & Data Export",
          caption:
            "Searchable history archive with health status filtering and CSV / JSON export buttons.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/flora-ai/catalog.webp",
          title: "Indian Botanical Species Catalog",
          caption:
            "Curated reference catalog covering subcontinent spice crops, palms, and healing herbs.",
          device: "desktop",
          layout: "side",
        },
        {
          src: "/projects/flora-ai/mobile.webp",
          title: "Mobile Responsive Interface (Live Vercel)",
          caption: "390×844 mobile viewport captured from amrutproject.vercel.app.",
          device: "mobile",
          layout: "comparison",
        },
      ],
    },
    features: [
      {
        number: "01",
        title: "Camera Capture & Image Upload Scanner",
        description:
          "Users either upload an image or open the live camera viewfinder modal with daylight and leaf-focus guidance.",
        tech: ["React", "MediaDevices API", "Tailwind CSS"],
        screenshotSrc: "/projects/flora-ai/camera.webp",
        screenshotAlt: "FLORAai camera viewfinder modal",
        implemented: true,
      },
      {
        number: "02",
        title: "Gemini Vision Plant Health Diagnosis",
        description:
          "Base64 leaf imagery is analyzed via FastAPI + Gemini 3.1 Pro vision to return a structured health score (0–100), condition label, confidence, and organic remedies.",
        tech: ["FastAPI", "Gemini Vision", "Pydantic"],
        screenshotSrc: "/projects/flora-ai/results.webp",
        screenshotAlt: "FLORAai plant health report overview",
        implemented: true,
      },
      {
        number: "03",
        title: "Private Scan History & CSV/JSON Export",
        description:
          "All scans persist per authenticated user in MongoDB with search, status filters (Healthy, Deficiency, Blight), and one-click CSV/JSON export.",
        tech: ["MongoDB", "JWT httpOnly", "FastAPI"],
        screenshotSrc: "/projects/flora-ai/history.webp",
        screenshotAlt: "FLORAai scan history grid",
        implemented: true,
      },
      {
        number: "04",
        title: "Indian Botanical Catalog & Regional Names",
        description:
          "Includes local nicknames (such as Kannada Tengina Mara), species context, and organic remedy guidance tailored for Indian flora.",
        tech: ["React", "Radix UI"],
        screenshotSrc: "/projects/flora-ai/catalog.webp",
        screenshotAlt: "FLORAai Indian plants catalog",
        implemented: true,
      },
    ],
    implementedFeatures: [
      "Live deployment at amrutproject.vercel.app",
      "Public landing page and Indian subcontinent botanical catalog",
      "JWT httpOnly cookie authentication, password reset, and RBAC",
      "Camera viewfinder and image upload diagnostic workflow",
      "Gemini vision health score, diagnosis, and organic remedy reports",
      "User-scoped scan history with search, status filter, and CSV/JSON export",
    ],
    plannedFeatures: [
      "Full multilingual UI localization beyond regional plant nicknames",
      "On-device edge classification fallback for offline rural farms",
    ],
    overview:
      "FLORAai is a full-stack plant diagnostics web application built specifically for Indian subcontinent species—including coconut palms, curry leaf, cardamom, turmeric, black pepper, and garden plants.",
    problemStatement:
      "Generic Western plant apps miss regional Indian crops, local plant names, and organic remedies practical for home growers.",
    proposedSolution:
      "Combine a calm botanical React interface with a FastAPI + MongoDB + Gemini Vision backend that returns structured health reports and private scan archives.",
    targetUsers: [
      "Home gardeners and terrace growers in India",
      "Spice & plantation growers checking early foliar symptoms",
      "Students studying applied vision diagnostics",
    ],
    architecture: {
      summary:
        "React + Radix UI frontend communicating with a FastAPI backend secured by httpOnly JWT cookies, backed by MongoDB collections and Gemini 3.1 Pro vision.",
      nodes: [
        {
          id: "client",
          label: "React + Radix UI Client",
          layer: "Client",
          summary:
            "Landing, Botanical Catalog, Camera Viewfinder, Diagnostic Dashboard, and History views.",
          technologies: ["React", "Tailwind CSS", "Radix UI"],
        },
        {
          id: "auth",
          label: "JWT & RBAC Middleware",
          layer: "Auth",
          summary:
            "15-min access + 7-day refresh httpOnly cookies with bcrypt hashing and brute-force lockout.",
          technologies: ["JWT", "bcrypt", "httpOnly Cookies"],
        },
        {
          id: "api",
          label: "FastAPI Backend",
          layer: "API",
          summary:
            "Validates payloads via Pydantic, routes /api/scans, /api/spices, and /api/admin/stats.",
          technologies: ["Python", "FastAPI", "Pydantic"],
        },
        {
          id: "vision",
          label: "Gemini 3.1 Pro Vision",
          layer: "Intelligence",
          summary:
            "Analyzes base64 leaf images into structured JSON diagnosis, issues, and organic remedies.",
          technologies: ["Gemini Vision", "JSON Schema"],
        },
        {
          id: "db",
          label: "MongoDB Persistence",
          layer: "Data",
          summary:
            "Stores users, sessions, scans, and login_attempts with user-scoped isolation.",
          technologies: ["MongoDB", "TTL Indexes"],
        },
      ],
      edges: [
        { from: "client", to: "auth", protocol: "Cookie Credentials" },
        { from: "auth", to: "api", protocol: "Verified Request" },
        { from: "api", to: "vision", protocol: "Base64 Inference" },
        { from: "api", to: "db", protocol: "Motor / Async" },
      ],
      frontend: [
        "Editorial botanical palette (#F1F5EC / #1A3A1E) built with Tailwind CSS and Radix UI primitives",
        "Auto-refresh interceptor on 401 responses for seamless session continuity",
      ],
      backend: [
        "FastAPI REST API with bcrypt password rules, 5-attempt lockout, and server-side session revocation",
        "Deterministic reference fallback (is_mock: true) if upstream LLM key is unavailable",
      ],
      database: [
        "MongoDB collections for users, sessions, scans, and login_attempts with TTL auto-expiry",
      ],
      apiWorkflow: [
        "Authenticated user uploads or captures a plant leaf photo",
        "Frontend sends base64 payload to POST /api/scans",
        "FastAPI sends image to Gemini 3.1 Pro vision for structured JSON health assessment",
        "Diagnosis and organic remedies save to MongoDB and render in the report card",
      ],
    },
    journey: {
      planning:
        "Mapped auth flows, scan lifecycle, and a curated species list tailored to Indian kitchens and farms.",
      uiDecisions:
        "Paired warm sage surfaces with serif headings and clear framing hints inside the camera modal.",
      frontendImpl:
        "Implemented React dashboard, camera capture, printable health reports, and CSV/JSON history export.",
      backendIntegration:
        "Built FastAPI JWT auth, MongoDB scan isolation, Resend verification emails, and Gemini vision integration.",
      testingAndDeployment:
        "Deployed live on Vercel (amrutproject.vercel.app) with FastAPI service rewrites and documented tests in PROJECT_REPORT.md.",
    },
    challenges: [
      "Securing multi-user scan histories and token refresh without exposing JWTs in localStorage.",
      "Guiding outdoor users to take sharp, well-lit leaf photos before inference.",
    ],
    solutionsImplemented: [
      "Stored both access and refresh tokens in httpOnly Secure cookies with server-side session revocation.",
      "Embedded photo lighting and under-leaf inspection tips directly beside the scanner uploader.",
    ],
    lessonsLearned: [
      "Structured JSON schemas from vision models make UI rendering reliable and consistent.",
    ],
    futureImprovements: [
      "Add regional language report toggles (Kannada, Hindi, Tamil).",
      "Bundle a lightweight TFLite fallback for offline field checks.",
    ],
  },
  {
    id: "grossfit-ai",
    slug: "grossfit-ai",
    number: "03",
    name: "GROSSFIT AI",
    tagline: "Personalized Fitness and Workout Application",
    category: "Android Mobile App & ML",
    status: "Architecture & Mobile Prototype",
    hasAuthenticScreenshots: false,
    year: "2025",
    role: "Creator, Flutter Developer & ML Engineer",
    theme: {
      bgPrimary: "#202220",
      bgSecondary: "#323632",
      accent: "#D6F65A",
      darkSurface: true,
      urlLabel: "github.com/AMRUTACHARI/gross-fir-AI",
    },
    shortDescription:
      "An intelligent fitness application designed to provide personalized workout recommendations based on individual fitness goals, experience levels and available equipment.",
    mockupType: "grossfit",
    techStack: ["Flutter", "Dart", "Python", "FastAPI", "Scikit-learn", "Supabase", "PostgreSQL"],
    githubUrl: "https://github.com/AMRUTACHARI/gross-fir-AI",
    liveDemoUrl: null,
    screenshots: {
      gallery: [],
    },
    features: [
      {
        number: "01",
        title: "Random Forest Workout Dose Classifier",
        description:
          "Trained 120 decision trees on 27 goal/level/equipment combinations to prescribe Foundation, Steady, or Build workout volume bands based on consistency and past performance.",
        tech: ["Python", "Scikit-learn", "FastAPI"],
        implemented: true,
      },
      {
        number: "02",
        title: "Interactive Session Timer & Set Logger",
        description:
          "Flutter session runner tracks elapsed workout time, rest countdowns, completed sets/reps, difficulty rating, and commits logs via a single Supabase finish_workout RPC transaction.",
        tech: ["Flutter", "Dart", "Supabase RPC"],
        implemented: true,
      },
      {
        number: "03",
        title: "BMI Tracker & History",
        description:
          "Computes adult BMI live from height/weight inputs with screening disclaimers and saves historical snapshots to Supabase via record_bmi.",
        tech: ["Flutter", "PostgreSQL RLS"],
        implemented: true,
      },
      {
        number: "04",
        title: "Compiled Android Release & Device Screenshots",
        description:
          "Android Gradle generator and GitHub Actions APK build workflow are in place; device APK screenshots are pending Android SDK/emulator capture.",
        tech: ["GitHub Actions", "Android APK"],
        implemented: false,
      },
    ],
    implementedFeatures: [
      "Flutter screens for Launch, Auth, Profile, BMI, Workout Session, Progress, and Plan",
      "FastAPI /recommend service powered by Scikit-learn Random Forest (workout_model.pkl)",
      "Three passing backend tests covering FastAPI inference and all 27 planner combinations",
      "Supabase Auth + PostgreSQL schema with Row Level Security and transactional RPCs",
    ],
    plannedFeatures: [
      "Compiled Android APK run on physical device / emulator to capture authentic mobile screenshots",
      "Release keystore signing for distribution",
    ],
    overview:
      "GROSSFIT AI pairs a native Flutter mobile client with a Python FastAPI ML service and Supabase database. Rather than serving static templates, it adapts prescribed training volume from each user's recent session completion scores and weekly consistency.",
    problemStatement:
      "Static workout apps ignore whether a beginner owns full gym gear or only bodyweight, and rarely adapt prescription volume when consistency changes.",
    proposedSolution:
      "Combine strict constraint filtering (goal, level, owned equipment) with a Random Forest classifier that adjusts volume band dynamically while recording every set in Supabase.",
    targetUsers: [
      "Adults 18+ seeking structured Bulking, Cutting, or Weight Loss splits",
      "Home-workout users with zero or basic equipment (dumbbells, resistance bands)",
    ],
    architecture: {
      summary:
        "Flutter Android client authenticates with Supabase Auth, calls FastAPI /recommend with bearer token verification, and persists sessions atomically in PostgreSQL.",
      nodes: [
        {
          id: "flutter",
          label: "Flutter Mobile App",
          layer: "Client",
          summary:
            "Renders Launch, Auth, Profile, BMI, Workout Session timer, Progress charts, and Plan tabs.",
          technologies: ["Flutter", "Dart"],
        },
        {
          id: "supabase",
          label: "Supabase Auth & Postgres",
          layer: "Data",
          summary:
            "Manages email verification, RLS-protected BMI/session tables, and atomic finish_workout RPC.",
          technologies: ["Supabase", "PostgreSQL", "RLS"],
        },
        {
          id: "fastapi",
          label: "FastAPI /recommend API",
          layer: "API",
          summary:
            "Verifies Supabase JWT via HTTPBearer, validates 11 profile fields with Pydantic, and filters exercises.",
          technologies: ["Python", "FastAPI", "Pydantic"],
        },
        {
          id: "rf",
          label: "Random Forest Model",
          layer: "Intelligence",
          summary:
            "120-tree Scikit-learn classifier predicting Foundation, Steady, or Build volume bands (81.6% held-out accuracy).",
          technologies: ["Scikit-learn", "joblib", "pandas"],
        },
      ],
      edges: [
        { from: "flutter", to: "supabase", protocol: "Auth + RPC" },
        { from: "flutter", to: "fastapi", protocol: "Bearer JWT + JSON" },
        { from: "fastapi", to: "supabase", protocol: "Verify Token" },
        { from: "fastapi", to: "rf", protocol: "Predict Band" },
      ],
      frontend: [
        "Flutter screens in mobile/lib/screens/ using lime athletic accent (#C4F856) and Material 3 components",
        "Reduced-motion aware launch animation and live workout/rest stopwatches",
      ],
      backend: [
        "FastAPI endpoint validating age, height, weight, goal, level, equipment, duration, and consistency",
        "80/20 stratified Random Forest pipeline evaluated in backend/ml/evaluation.json",
      ],
      database: [
        "Supabase PostgreSQL tables with user-ID RLS policies and transactional session + log commits",
      ],
      apiWorkflow: [
        "User signs in via Supabase Auth and opens the Workout tab",
        "Flutter sends profile + recent consistency metrics with Bearer token to FastAPI /recommend",
        "FastAPI verifies token against Supabase Auth and evaluates workout_model.pkl",
        "Returned workout plan runs in Session screen and saves via finish_workout RPC",
      ],
    },
    journey: {
      planning:
        "Defined 27 constraint combinations (3 goals × 3 levels × 3 equipment tiers) and an adaptive volume band output.",
      uiDecisions:
        "Used high-contrast dark surfaces paired with #C4F856 / #D6F65A athletic lime accents for glanceable gym readability.",
      frontendImpl:
        "Built 7 modular Dart screens (launch, auth, profile, workout, bmi, progress, plan) with live timers and validation.",
      backendIntegration:
        "Connected FastAPI to Supabase token verification and exported evaluation metrics for viva transparency.",
      testingAndDeployment:
        "Three Python ML/planner/API tests passed; Flutter SDK and Android emulator capture remain pending on a local Android environment.",
    },
    challenges: [
      "Ensuring ML recommendations never violate user equipment constraints (e.g., No Equipment).",
      "Keeping workout summary and per-exercise logs consistent if network drops mid-save.",
    ],
    solutionsImplemented: [
      "Enforced strict category/equipment filtering in planner.py before applying the ML volume band.",
      "Used a single PostgreSQL RPC transaction (finish_workout) so summary and exercise logs commit together.",
    ],
    lessonsLearned: [
      "Separating hard safety/equipment constraints from ML volume tuning makes predictions predictable.",
    ],
    futureImprovements: [
      "Run Flutter build on Android emulator/device and capture live screenshots for this case study.",
      "Add real-world longitudinal training feedback beyond synthetic scenario splits.",
    ],
  },
  {
    id: "agentos",
    slug: "agentos",
    number: "04",
    name: "AgentOS",
    tagline: "AI Workforce Automation Platform",
    category: "Full-Stack AI Application",
    status: "In Development",
    hasAuthenticScreenshots: false,
    isConcept: true,
    year: "In Progress",
    role: "System Architect & Full-Stack Designer",
    theme: {
      bgPrimary: "#FFFEFA",
      bgSecondary: "#F5F5F0",
      accent: "#507A60",
      darkSurface: false,
      urlLabel: "Design Concept · In Development",
    },
    shortDescription:
      "AgentOS is an AI-powered workforce automation platform designed to help individuals and businesses create, manage and coordinate intelligent AI agents that automate repetitive tasks, streamline workflows and improve productivity.",
    mockupType: "agentos",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "LangGraph", "Supabase"],
    proposedStackGroups: [
      {
        layer: "Frontend (Proposed)",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        layer: "Backend (Proposed)",
        items: ["Python", "FastAPI"],
      },
      {
        layer: "Database (Proposed)",
        items: ["PostgreSQL", "Supabase"],
      },
      {
        layer: "Artificial Intelligence (Proposed)",
        items: ["LLM APIs", "LangGraph", "AI Agents"],
      },
      {
        layer: "Infrastructure (Proposed)",
        items: ["Docker", "Vercel"],
      },
    ],
    githubUrl: null,
    liveDemoUrl: "https://atmos-ai-india.vercel.app/",
    screenshots: {
      gallery: [],
    },
    features: [
      {
        number: "01",
        title: "AI Agent Creation & Management",
        description:
          "Define specialized agent personas with scoped instructions, tool boundaries, and reusable templates.",
        tech: ["Next.js", "TypeScript", "Supabase"],
        implemented: false,
      },
      {
        number: "02",
        title: "Multi-Agent Collaboration & Visual Workflow Builder",
        description:
          "Connect sequential or branched agent steps with typed input/output contracts and inspectable handoffs.",
        tech: ["LangGraph", "FastAPI", "React"],
        implemented: false,
      },
      {
        number: "03",
        title: "Real-Time Activity Monitoring & Productivity Analytics",
        description:
          "Observe active agent runs, step latencies, approval gates, and automated reporting summaries in one calm workspace.",
        tech: ["PostgreSQL", "FastAPI", "SSE"],
        implemented: false,
      },
      {
        number: "04",
        title: "Third-Party API Integration & Team Workspace",
        description:
          "Connect external webhooks and team workspaces with AI-powered decision support and audit logs.",
        tech: ["Docker", "Vercel", "REST APIs"],
        implemented: false,
      },
    ],
    implementedFeatures: [
      "Product problem framing and AI workflow orchestration architecture concept",
      "Scandinavian-minimal UI workspace & agent pipeline design concept",
    ],
    plannedFeatures: [
      "AI Agent Creation and Management",
      "Multi-Agent Collaboration",
      "Intelligent Task Automation",
      "Visual Workflow Builder",
      "Real-Time Activity Monitoring",
      "Productivity Analytics",
      "AI-Powered Decision Support",
      "Third-Party API Integration",
      "Team Collaboration Workspace",
      "Automated Reporting",
    ],
    roadmap: [
      {
        number: "01",
        title: "Research and Planning",
        state: "In Progress",
        summary:
          "Evaluating LangGraph orchestration patterns, human-in-the-loop approval gates, and typed task schemas.",
        deliverables: ["Agent role taxonomy", "Workflow state schema", "Scope specification"],
      },
      {
        number: "02",
        title: "UI/UX Design",
        state: "In Progress",
        summary:
          "Refining the calm Scandinavian-minimal workspace, sidebar navigation, and visual pipeline inspection cards.",
        deliverables: ["Design concept panels", "Palette (#FFFEFA / #507A60)", "Workflow node UI"],
      },
      {
        number: "03",
        title: "Frontend Development",
        state: "Planned",
        summary:
          "Build the Next.js + TypeScript control plane with interactive agent creation and live run streaming.",
        deliverables: ["Agent builder UI", "Live monitor drawer", "Workspace views"],
      },
      {
        number: "04",
        title: "Backend Development",
        state: "Planned",
        summary:
          "Implement FastAPI task queue endpoints, PostgreSQL/Supabase persistence, and authentication.",
        deliverables: ["FastAPI orchestrator", "Supabase schema", "Auth & RBAC"],
      },
      {
        number: "05",
        title: "AI Agent Integration",
        state: "Planned",
        summary:
          "Connect LLM APIs and LangGraph state graphs for multi-agent execution and result validation.",
        deliverables: ["LangGraph runner", "Tool adapters", "Schema validation"],
      },
      {
        number: "06",
        title: "Testing and Optimization",
        state: "Planned",
        summary:
          "Verify failure retries, timeout guards, accessibility, and latency across multi-step runs.",
        deliverables: ["Integration tests", "Error boundary verification"],
      },
      {
        number: "07",
        title: "Production Deployment",
        state: "Planned",
        summary:
          "Containerize backend services with Docker and deploy the frontend control plane on Vercel.",
        deliverables: ["Dockerized API", "Vercel deployment", "Live preview"],
      },
    ],
    overview:
      "AgentOS is an ongoing full-stack AI engineering project focused on turning fragmented AI chat prompts into structured, auditable multi-agent workflows with a calm, nature-inspired interface.",
    problemStatement:
      "Managing multi-step AI tasks across isolated chat threads hides intermediate state, breaks reproducibility, and makes business or personal automation hard to trust.",
    proposedSolution:
      "Provide an organized workforce workspace where users create specialized AI agents, compose inspectable workflows, validate intermediate results, and review productivity logs cleanly.",
    targetUsers: [
      "Individuals automating recurring research, drafting, and operational tasks",
      "Small teams coordinating specialized AI workflows with human oversight",
    ],
    architecture: {
      summary:
        "Proposed architecture pairing a Next.js + TypeScript workspace with a Python/FastAPI + LangGraph orchestration service backed by Supabase PostgreSQL.",
      isProposed: true,
      nodes: [
        {
          id: "workspace",
          label: "Next.js Workspace (Proposed)",
          layer: "Client",
          summary: "Calm agent creation, workflow builder, and real-time run monitor.",
          technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        },
        {
          id: "api",
          label: "FastAPI Gateway (Proposed)",
          layer: "API",
          summary: "Handles workflow triggers, SSE run streaming, and third-party API connectors.",
          technologies: ["Python", "FastAPI"],
        },
        {
          id: "langgraph",
          label: "LangGraph Agents (Proposed)",
          layer: "Intelligence",
          summary: "Coordinates task analysis, agent selection, execution, and result validation.",
          technologies: ["LangGraph", "LLM APIs"],
        },
        {
          id: "db",
          label: "Supabase Postgres (Proposed)",
          layer: "Data",
          summary: "Stores agent definitions, workflow graphs, and audit telemetry.",
          technologies: ["PostgreSQL", "Supabase"],
        },
      ],
      edges: [
        { from: "workspace", to: "api", protocol: "HTTPS / SSE (Proposed)" },
        { from: "api", to: "langgraph", protocol: "Task Graph (Proposed)" },
        { from: "api", to: "db", protocol: "SQL Persistence (Proposed)" },
      ],
      frontend: [
        "Planned Next.js App Router workspace in #FFFEFA / #F5F5F0 / #507A60 editorial aesthetic",
      ],
      backend: [
        "Proposed FastAPI orchestration service with Docker container packaging",
      ],
      database: [
        "Proposed PostgreSQL schema on Supabase for agents, workflows, runs, and team workspaces",
      ],
      apiWorkflow: [
        "User Request enters the AgentOS workspace",
        "Task Analysis decomposes the request into scoped subtasks",
        "AI Agent Selection routes steps to specialized agents via LangGraph",
        "Task Execution & Result Validation verify schema output before Final Output",
      ],
    },
    journey: {
      planning:
        "Currently exploring multi-agent state machines, explicit validation gates, and clean UX patterns for non-technical operators.",
      uiDecisions:
        "Adopted Scandinavian minimalism (#FFFEFA paper, #F5F5F0 warm stone, #20221F ink, #507A60 forest green) so AI orchestration feels calm rather than overwhelming.",
      frontendImpl:
        "Design Concept stage — workspace panels and workflow diagrams are presented as concepts while implementation is planned.",
      backendIntegration:
        "Proposed FastAPI + LangGraph + Supabase stack; implementation has not started yet.",
      testingAndDeployment:
        "Pending implementation milestones 03–07.",
    },
    challenges: [
      "Making multi-agent state transitions understandable without overwhelming users with node graphs.",
      "Designing reliable validation checkpoints before external API actions execute.",
    ],
    solutionsImplemented: [
      "Created a calm six-stage pipeline mental model with explicit Result Validation before Final Output.",
    ],
    lessonsLearned: [
      "Transparency around development stage and explicit agent contracts matter more than premature complexity.",
    ],
    futureImprovements: [
      "Initialize the AgentOS repository and begin Milestone 03 (Frontend Development).",
      "Publish genuine development screenshots once the initial workspace runs locally.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectsData.find((project) => project.slug === slug);
}
