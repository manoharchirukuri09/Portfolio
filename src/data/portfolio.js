// ─── PERSONAL ───────────────────────────────────────────────────────────────
export const personal = {
  name:      "Chirukuri Manohar",
  firstName: "Chirukuri",
  lastName:  "Manohar",
  role:      "Java Full Stack Developer",
  email:     "manoharchirukuri2909@gmail.com",
  phone:     "+91 8919409440",
  location:  "Tamil Nadu, India",
  linkedin:  "https://linkedin.com/in/manoharchirukuri",
  github:    "https://github.com/manoharchirukuri09",
  photo:     "/photo.png",
  available: true,
  summary:
    "Java Full Stack Developer with strong expertise in Spring Boot, REST APIs, React, and MySQL. " +
    "Skilled in building scalable, secure full-stack applications using JWT authentication, MVC " +
    "architecture, and database optimization. Passionate about backend development, API integration, " +
    "and writing clean, production-ready code.",
};

// ─── STATS ──────────────────────────────────────────────────────────────────
export const stats = [
  { value: "300+", label: "DSA Problems",    note: "across platforms"      },
  { value: "8.97", label: "CGPA",            note: "B.Tech CSE"            },
  { value: "~33%", label: "API Latency Cut", note: "Hotel Booking project" },
  { value:  "3",   label: "Live Projects",   note: "deployed on Vercel"    },
];

// ─── EDUCATION ───────────────────────────────────────────────────────────────
export const education = [
  {
    institution: "Kalasalingam Academy of Research and Education",
    short:       "KARE University",
    degree:      "B.Tech — Computer Science & Engineering",
    score:       "CGPA: 8.97",
    period:      "Sep 2022 – Apr 2026",
    location:    "Tamil Nadu, India",
    status:      "Completed",
    icon:        "🎓",
    color:       "#2563eb",
  },
  {
    institution: "Geetanjali Junior College",
    short:       "Geetanjali Junior College",
    degree:      "Higher Secondary Education (12th)",
    score:       "Score: 88%",
    period:      "Jun 2020 – Mar 2022",
    location:    "Andhra Pradesh, India",
    status:      "Completed",
    icon:        "📚",
    color:       "#7c3aed",
  },
  {
    institution: "Sri Vivekananda High School",
    short:       "Sri Vivekananda High School",
    degree:      "Secondary Education (10th)",
    score:       "Score: 92%",
    period:      "Jun 2019 – Apr 2020",
    location:    "Andhra Pradesh, India",
    status:      "Completed",
    icon:        "🏫",
    color:       "#059669",
  },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────
export const skillGroups = [
  { label: "Languages",          icon: "⚙️", color: "#2563eb", tags: ["Java", "JavaScript"] },
  { label: "Backend",            icon: "🚀", color: "#7c3aed", tags: ["Spring Boot", "REST APIs", "MVC Architecture", "JWT Authentication", "Spring Security"] },
  { label: "Frontend",           icon: "🎨", color: "#0891b2", tags: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
  { label: "Database",           icon: "🗄️", color: "#059669", tags: ["MySQL", "MongoDB", "Schema Design", "Query Optimization"] },
  { label: "Tools & Deployment", icon: "🛠️", color: "#d97706", tags: ["Git", "GitHub", "Postman", "Vercel", "Render"] },
  { label: "Core CS",            icon: "🧠", color: "#dc2626", tags: ["DSA", "OOP", "DBMS", "OS", "Computer Networks"] },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────
export const projects = [
  {
    id:      "hotel-booking",
    num:     "01",
    name:    "Hotel Booking System",
    tagline: "Full-stack booking platform — JWT auth, room management & conflict-safe reservations",
    type:    "Full Stack Web App",
    year:    "2024",
    status:  "Live",
    color:   "#2563eb",
    github:  "https://github.com/manoharchirukuri09/Hotel-Booking-System",
    live:    "https://hotel-booking-system-krtz.vercel.app/",
    stack:   ["Spring Boot", "React", "MySQL", "JWT", "Spring Security", "REST API"],
    overview:
      "A production-grade hotel booking application built end-to-end. The backend handles " +
      "authenticated booking flows, room availability checks, and double-booking conflict resolution " +
      "using database-level locking. Focused time on MySQL schema design and query indexing " +
      "reduced API response time by ~33%.",
    problem:
      "Booking systems fail when concurrent requests try to reserve the same room simultaneously. " +
      "Most simple implementations don't handle this — leading to double-bookings and unhappy guests.",
    solution:
      "Designed a normalized MySQL schema with explicit row-level locking on reservation writes, " +
      "combined with application-layer validation to catch conflicts before they hit the database. " +
      "JWT-based role auth ensures only verified guests and admins can access sensitive endpoints.",
    impact: [
      { metric: "~33%",   label: "Faster API response",      note: "450ms → ~300ms via schema indexing"       },
      { metric: "JWT",    label: "Stateless auth",           note: "Role-based: guest + admin access tiers"   },
      { metric: "0",      label: "Double-booking conflicts", note: "Row-level locking + app-layer validation"  },
      { metric: "3-tier", label: "Clean architecture",       note: "Controller → Service → Repository"        },
    ],
    features: [
      "User registration & JWT login with role-based access control",
      "Room search with date-range availability filtering",
      "Booking workflow: reserve → confirm → cancel",
      "Admin panel: manage rooms, view all bookings, update status",
      "Normalized MySQL schema — 3NF with composite indexes",
      "API response time optimized from ~450ms to ~300ms",
      "Double-booking prevention via DB-level row locking",
      "Responsive React UI with protected routes",
    ],
    architecture: [
      { layer: "Frontend", tech: "React + Tailwind CSS",  desc: "SPA with protected routes, booking UI, and admin dashboard" },
      { layer: "Backend",  tech: "Spring Boot (Java)",    desc: "REST API layer with JWT filter chain and service logic"     },
      { layer: "Database", tech: "MySQL",                 desc: "Normalized schema, indexed queries, row-level locking"      },
      { layer: "Auth",     tech: "Spring Security + JWT", desc: "Stateless token auth with role-based access control"       },
      { layer: "Deploy",   tech: "Vercel + Render",       desc: "Frontend on Vercel, backend API on Render"                 },
    ],
  },
  {
    id:      "doctor-appointment",
    num:     "02",
    name:    "Doctor Appointment System",
    tagline: "Healthcare platform — patient booking, doctor scheduling & role-based admin control",
    type:    "Full Stack Web App",
    year:    "2025",
    status:  "Live",
    color:   "#7c3aed",
    github:  "https://github.com/manoharchirukuri09",
    live:    "https://doctor-appointment-system-xi-three.vercel.app/",
    stack:   ["React", "Spring Boot", "MySQL", "JWT", "REST API", "Spring Security"],
    overview:
      "A full-stack healthcare appointment platform built to handle the real-world complexity of " +
      "patient-doctor scheduling. Three distinct user roles — patient, doctor, and admin — each " +
      "with their own protected workflows. Built with a secure JWT auth system and RESTful APIs " +
      "designed for reliability and maintainability.",
    problem:
      "Healthcare appointment scheduling is complex — patients need to book slots, doctors need to " +
      "manage their availability, and admins need oversight of the whole system. Most simple " +
      "implementations collapse under this multi-role complexity.",
    solution:
      "Implemented a 3-role JWT auth system (patient / doctor / admin) with Spring Security, " +
      "each role accessing only its permitted endpoints. Designed RESTful APIs with optimized " +
      "backend workflows for scheduling, combined with a responsive React UI that adapts " +
      "to the logged-in user's role.",
    impact: [
      { metric: "3",         label: "User roles",           note: "Patient · Doctor · Admin — fully isolated"   },
      { metric: "JWT",       label: "Secure auth",          note: "Role-based Spring Security filter chain"     },
      { metric: "RESTful",   label: "Clean API design",     note: "Optimized scheduling & management endpoints" },
      { metric: "Responsive",label: "React frontend",       note: "Works across all screen sizes"               },
    ],
    features: [
      "Patient registration, login, and appointment booking by specialisation",
      "Doctor dashboard: view scheduled appointments, manage availability",
      "Admin panel: manage doctors, patients, and all appointments",
      "JWT authentication with 3-tier role-based access control",
      "RESTful APIs optimized for appointment scheduling workflows",
      "MySQL database with reliable healthcare data handling",
      "Responsive React UI with role-aware navigation and route guards",
      "Appointment status tracking: booked → confirmed → completed / cancelled",
    ],
    architecture: [
      { layer: "Frontend",  tech: "React",                  desc: "Role-aware SPA — different views per patient/doctor/admin" },
      { layer: "Backend",   tech: "Spring Boot (Java)",     desc: "RESTful APIs with role-based Spring Security filters"      },
      { layer: "Database",  tech: "MySQL",                  desc: "Relational schema for users, appointments, schedules"      },
      { layer: "Auth",      tech: "JWT + Spring Security",  desc: "3-role stateless auth — patient, doctor, admin"           },
      { layer: "Deploy",    tech: "Vercel + Render",        desc: "Frontend on Vercel, backend API on Render"                },
    ],
  },
  {
    id:      "cgpa-booster",
    num:     "03",
    name:    "CGPA Booster",
    tagline: "Real-time academic forecasting tool — dynamic calculation engine & modular design",
    type:    "Utility Web App",
    year:    "2023",
    status:  "Live",
    color:   "#059669",
    github:  "https://github.com/manoharchirukuri09/CGPA-Booster",
    live:    "https://cgpa-booster-delta.vercel.app/",
    stack:   ["HTML5", "CSS3", "JavaScript"],
    overview:
      "A utility tool for students to predict and plan their CGPA across multiple semesters. " +
      "Focused on making the calculation engine both accurate and modular — future grade scale " +
      "changes can be plugged in without touching core logic.",
    problem:
      "Students manually calculate CGPA in spreadsheets, making it error-prone and hard to " +
      "run 'what-if' scenarios like 'what score do I need this semester to hit 9.0?'",
    solution:
      "A modular calculation engine with clearly separated concerns: input parsing, " +
      "grade-to-point conversion, weighted average computation, and result rendering. " +
      "Each module is independently testable and swappable.",
    impact: [
      { metric: "Live",    label: "Real-time calculation",  note: "Instant CGPA update on every input"     },
      { metric: "Modular", label: "Pluggable engine",       note: "Swap grade scales without breaking logic"},
      { metric: "Multi",   label: "Multi-semester support", note: "Forecast across entire degree program"  },
      { metric: "Mobile",  label: "Fully responsive",       note: "Works on all screen sizes"              },
    ],
    features: [
      "Real-time CGPA calculation as you type — no submit button needed",
      "Multi-semester input — plan your full degree trajectory",
      "'What-if' mode: enter target CGPA to get required semester score",
      "Supports 10-point and 4-point grading scales",
      "Modular calculation engine — grade scales are swappable configs",
      "Input validation with clear error messages",
      "Fully responsive — tested on mobile, tablet, and desktop",
    ],
    architecture: [
      { layer: "UI Layer", tech: "HTML5 + CSS3",       desc: "Form-driven UI with real-time event listeners"},
      { layer: "Engine",   tech: "JavaScript modules", desc: "Pure functions: parse → convert → compute"   },
      { layer: "Config",   tech: "Grade scale JSON",   desc: "Swappable grade configs without code changes" },
      { layer: "State",    tech: "URL query strings",  desc: "Shareable state via encoded URL parameters"  },
      { layer: "Deploy",   tech: "Vercel",             desc: "Static site, instant global CDN delivery"    },
    ],
  },
];

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────
export const certifications = [
  { icon: "🏆", name: "Java Full Stack",               issuer: "Wipro",           color: "#2563eb", link: "https://drive.google.com/drive/folders/1eVuLD7A9frpo8IkjJWguBJGQMOOJzbsg" },
  { icon: "🎓", name: "Introduction to Databases",     issuer: "Meta — Coursera", color: "#7c3aed", link: "https://www.coursera.org/account/accomplishments/verify/9LH9TQG3FRFS"     },
  { icon: "📊", name: "Design & Analysis of Algorithms", issuer: "CodeChef",      color: "#d97706", link: "https://www.codechef.com/certificates/public/6775f7d"                   },
  { icon: "☕", name: "Java & DSA",                    issuer: "Apna College",    color: "#059669", link: "https://drive.google.com/drive/folders/1IDvEjRQe9Ntzc64c82iHn3rZuyEEy9zD"  },
];

// ─── LEADERSHIP ───────────────────────────────────────────────────────────────
export const leadership = [
  {
    role: "Vice President", org: "Scorecraft Club", institution: "Kalasalingam University",
    icon: "🏛️",
    link: "https://drive.google.com/drive/folders/15DKXWehXFol6jg4Cxuq5tg-sbG6X0JWl",
    bullets: ["Organized technical events and inter-college coding competitions", "Mentored 30+ students in DSA and full-stack development practices"],
  },
  {
    role: "Volunteer", org: "NSS", institution: "Kalasalingam University",
    icon: "🤝",
    link: "https://drive.google.com/drive/folders/1K6r2phc_bE8SxP5pILnk8P9VlR6ybumf",
    bullets: ["Contributed to community outreach and social awareness programs", "Participated in rural development and environmental campaigns"],
  },
];

// ─── VALUE PROPS ─────────────────────────────────────────────────────────────
export const valueProps = [
  {
    icon: "🚀", color: "#2563eb",
    title: "Backend that scales",
    desc:  "I design REST APIs with clean layering (Controller → Service → Repository), stateless JWT auth, and MySQL schemas optimized for real query loads — not just happy-path demos.",
  },
  {
    icon: "🎨", color: "#7c3aed",
    title: "Frontend that converts",
    desc:  "React UIs that are fast, accessible, and responsive. I care about render performance, state shape, and user experience — not just making things look nice.",
  },
  {
    icon: "📐", color: "#059669",
    title: "Architecture-first thinking",
    desc:  "I separate concerns deliberately. Clean modules, modular engines, and normalized schemas mean my code is easy to extend, debug, and hand off to a team.",
  },
  {
    icon: "📊", color: "#d97706",
    title: "Data-backed decisions",
    desc:  "I profile and measure. 33% API speedup, optimized response times — I find the bottleneck and fix it with evidence, not guesswork.",
  },
];
