// All site content lives here, so updating the portfolio means editing this file only.

export const profile = {
  name: "Divyanshu Vats",
  role: "Full-stack engineer",
  location: "Karnal, Haryana, India",
  email: "divyanshuvats1006@gmail.com",
  phone: "+91 82784 78622",
  github: "https://github.com/divyanshuvats10",
  linkedin: "https://www.linkedin.com/in/divyanshuvats-/",
  resume: "/resume.pdf",
};

export const headlineStats = [
  { value: "98.4%", label: "accuracy on a 41k-email held-out test set", project: "PhishCease" },
  { value: "17×", label: "lower p95 latency at 2,000 RPS with a Redis cache", project: "Link Shortener" },
  { value: "31", label: "typed REST endpoints behind role-based access", project: "ClassAid" },
  { value: "8.36", label: "CGPA, B.Tech CSE, Dean's top 10%", project: "LPU" },
];

export const projects = [
  {
    id: "phishcease",
    name: "PhishCease",
    year: "2026",
    kind: "Security · Machine learning",
    summary:
      "A phishing detection platform that scans URLs, emails and SMS with two locally trained classifiers, threat-intel lookups and AI explanations of each verdict.",
    points: [
      "Email classifier (TF-IDF + Logistic Regression) trained on 207k deduplicated emails from 9 public corpora; picked over Random Forest and Naive Bayes on a validation split.",
      "Four Docker services (React client, Node API, Flask ML service, MongoDB) start with one docker compose up.",
      "Forward a suspicious email to the project inbox and a Gmail API worker replies with an HTML threat report.",
      "Streams AI explanations for suspicious verdicts, plus an admin analytics dashboard and a terminal-style SOC console UI.",
    ],
    metrics: [
      { value: "98.4%", label: "accuracy" },
      { value: "0.983", label: "F1 score" },
      { value: "1.7%", label: "false positives" },
    ],
    stack: ["React", "Node.js", "Express", "Python", "Flask", "scikit-learn", "MongoDB", "Docker", "VirusTotal API"],
    live: "https://phishing-detection-sysetm.vercel.app",
    code: "https://github.com/divyanshuvats10/phishing_detection_sysetm",
    image: "/images/phishing_detection_sysetm.png",
  },
  {
    id: "shortener",
    name: "Link Shortener",
    year: "2026",
    kind: "Backend · Performance",
    summary:
      "A URL shortener built to be measured under load: Spring Boot 3 on Java 21, PostgreSQL, a Redis cache and rate limiter, and Kafka for click analytics.",
    points: [
      "Redirects resolve from Redis first and fall back to PostgreSQL; each click is published to Kafka and rolled up hourly.",
      "Per-API-key rate limiting with a Redis token bucket written in Lua.",
      "Load-tested with k6: at 2,000 RPS the cache keeps p95 at 10.7 ms where PostgreSQL alone reaches 180 ms.",
      "Testcontainers integration tests and a dependency-free web UI with hand-drawn SVG analytics charts.",
    ],
    metrics: [
      { value: "17×", label: "lower p95" },
      { value: "15×", label: "lower p99" },
      { value: "2,000", label: "requests / sec" },
    ],
    stack: ["Java 21", "Spring Boot 3", "PostgreSQL", "Redis", "Kafka", "k6", "Testcontainers", "Docker"],
    code: "https://github.com/divyanshuvats10/link-shortener",
    chart: {
      title: "Redirect p95 latency at 2,000 RPS",
      unit: "ms",
      rows: [
        { label: "PostgreSQL only", value: 180.31 },
        { label: "Redis cache", value: 10.7, highlight: true },
      ],
    },
  },
  {
    id: "classaid",
    name: "ClassAid",
    year: "2026",
    kind: "Full stack · TypeScript",
    summary:
      "A facilities system for a college campus: students report a broken desk or fan, workers resolve it, and admins manage 60 blocks of rooms.",
    points: [
      "31 REST endpoints in a TypeScript Express 5 API over a Block → Floor → Room → Object hierarchy.",
      "Role-based access for Admin, Worker and Student with server-side sessions and bcrypt-hashed passwords.",
      "Drag-and-drop room layout editor, so every complaint points at the exact object in the room.",
      "Shipped two deployment versions: Jenkins CI and Kubernetes on Minikube.",
    ],
    metrics: [
      { value: "31", label: "endpoints" },
      { value: "3", label: "user roles" },
      { value: "60", label: "blocks seeded" },
    ],
    stack: ["TypeScript", "React 19", "Express 5", "MongoDB", "Tailwind", "Jenkins", "Kubernetes"],
    code: "https://github.com/divyanshuvats10/classaid2.0",
    extraLinks: [
      { label: "Kubernetes", href: "https://github.com/divyanshuvats10/ClassAid_Kubernetes" },
      { label: "Jenkins", href: "https://github.com/divyanshuvats10/ClassAid_jenkins" },
    ],
    image: "/images/classaid2.0.png",
  },
  {
    id: "crmora",
    name: "Crmora",
    year: "2025",
    kind: "Full stack · AI",
    summary:
      "A mini CRM where you describe a customer segment in plain English and Google Gemini turns it into filter rules, then drafts the campaign messages.",
    points: [
      "Customer and order writes return immediately: the API appends to Redis Streams and a PM2-managed consumer persists them.",
      "Failed stream messages are retried and processed ones acknowledged, so nothing is handled twice.",
      "Google OAuth sign-in with JWTs on every protected route.",
    ],
    metrics: [
      { value: "Async", label: "writes via streams" },
      { value: "NL→rules", label: "segmentation" },
    ],
    stack: ["React 19", "Node.js", "Express", "Redis Streams", "MongoDB", "Gemini", "Passport.js"],
    live: "https://mini-crm-two-chi.vercel.app",
    code: "https://github.com/divyanshuvats10/mini-CRM-project",
    image: "/images/mini-CRM-project.png",
  },
  {
    id: "kisaan2bazaar",
    name: "Kisaan2Bazaar",
    year: "2024",
    kind: "Hackathon · Marketplace",
    summary:
      "A farm-to-consumer marketplace built for Smart India Hackathon 2024: farmers list produce with photos and sell directly, without a middleman.",
    points: [
      "Separate buyer and seller accounts, each with its own dashboard and database.",
      "Seller listings, buyer cart and orders, category search, and a weather page for farmers.",
    ],
    metrics: [{ value: "SIH", label: "2024 internal round" }],
    stack: ["JavaScript", "Bootstrap", "Node.js", "Express", "MongoDB"],
    code: "https://github.com/divyanshuvats10/Kisaan2Bazaar",
    image: "/images/Kisaan2Bazaar.png",
  },
];

export const earlierWork = [
  { name: "Expenz", note: "Expense tracker", href: "https://github.com/divyanshuvats10/Expenz" },
  { name: "YouTube clone", note: "React frontend + Node backend", href: "https://github.com/divyanshuvats10/yt_frontend" },
  { name: "NeetCode submissions", note: "DSA practice log", href: "https://github.com/divyanshuvats10/neetcode-submissions" },
];

// icon = file name in public/icons/stack (no extension); badge = text shown when there is no icon.
// used = projects on this page that use it, shown on the tile.
export const skills = [
  { group: "Languages", items: [
    { name: "Java", icon: "openjdk", used: "Link Shortener" },
    { name: "Python", icon: "python", used: "PhishCease" },
    { name: "TypeScript", icon: "typescript", used: "ClassAid" },
    { name: "JavaScript", icon: "javascript", used: "Crmora, Kisaan2Bazaar" },
    { name: "C++", icon: "cplusplus", used: "DSA practice" },
    { name: "C", icon: "c" },
    { name: "PHP", icon: "php" },
  ] },
  { group: "Frontend", items: [
    { name: "React", icon: "react", used: "4 projects" },
    { name: "Angular", icon: "angular" },
    { name: "Tailwind CSS", icon: "tailwindcss", used: "PhishCease, ClassAid" },
    { name: "Vite", icon: "vite", used: "ClassAid, Crmora" },
    { name: "HTML", icon: "html5" },
    { name: "CSS", icon: "css" },
  ] },
  { group: "Backend", items: [
    { name: "Node.js", icon: "nodedotjs", used: "4 projects" },
    { name: "Express", icon: "express", used: "PhishCease, ClassAid" },
    { name: "Spring Boot", icon: "springboot", used: "Link Shortener" },
    { name: "Flask", icon: "flask", used: "PhishCease" },
    { name: "Django", icon: "django" },
  ] },
  { group: "Data", items: [
    { name: "MongoDB", icon: "mongodb", used: "4 projects" },
    { name: "PostgreSQL", icon: "postgresql", used: "Link Shortener" },
    { name: "Redis", icon: "redis", used: "Shortener, Crmora" },
    { name: "Kafka", icon: "apachekafka", used: "Link Shortener" },
    { name: "MySQL", icon: "mysql" },
  ] },
  { group: "ML & AI", items: [
    { name: "scikit-learn", icon: "scikitlearn", used: "PhishCease" },
    { name: "Pandas", icon: "pandas", used: "PhishCease" },
    { name: "NumPy", icon: "numpy", used: "PhishCease" },
    { name: "Gemini API", icon: "googlegemini", used: "Crmora" },
  ] },
  { group: "DevOps & cloud", items: [
    { name: "Docker", icon: "docker", used: "PhishCease, Shortener" },
    { name: "Kubernetes", icon: "kubernetes", used: "ClassAid" },
    { name: "Jenkins", icon: "jenkins", used: "ClassAid" },
    { name: "AWS", badge: "AWS" },
    { name: "Vercel", icon: "vercel", used: "PhishCease, Crmora" },
    { name: "k6", icon: "k6", used: "Link Shortener" },
    { name: "Git", icon: "git" },
  ] },
];

export const timeline = [
  { date: "Dec 2026", title: "Link Shortener: load-tested to 2,000 RPS", body: "Measured cache vs no-cache latency with k6 and documented the results." },
  { date: "Jun 2026", title: "B.Tech CSE, Lovely Professional University", body: "Graduated with a CGPA of 8.36 (2022–2026)." },
  { date: "May 2026", title: "Built PhishCease", body: "ML-backed phishing detection with a dedicated Python microservice." },
  { date: "Apr 2025", title: "150 LeetCode problems, 50-day streak", body: "Daily problem solving to sharpen algorithms and data structures." },
  { date: "Oct 2024", title: "NPTEL: Cloud Computing", body: "Service and deployment models, cloud security and management.", href: "https://drive.google.com/file/d/16-AbF58Sgf0ddUGQKX3P4_X7CLDE7zWc/view?usp=sharing" },
  { date: "Sep 2024", title: "Dean's list, top 10% of students", body: "For academic performance and extracurricular activities." },
  { date: "Aug 2024", title: "Smart India Hackathon, LPU round", body: "Built Kisaan2Bazaar, a direct farmer-to-consumer marketplace." },
  { date: "Jun–Jul 2024", title: "GeeksforGeeks: Complete Interview Preparation", body: "DSA, system design and core CS; built a Sudoku solver." },
  { date: "May 2024", title: "Coursera: Node.js and Web Development", body: "Server-side JavaScript with Node.js; HTML, CSS and JavaScript for web developers.", href: "https://www.coursera.org/account/accomplishments/verify/MBYUPQLZHF7Y" },
];
