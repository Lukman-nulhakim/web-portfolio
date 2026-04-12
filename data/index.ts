import { Skill, Experience, Project } from "@/types";

export const skills: Skill[] = [
  {
    name: "Flutter",
    icon: "🐦",
    color: "from-primary-500/20 to-cyan-500/10",
    border: "border-primary-500/20",
    text: "text-primary-300",
  },
  {
    name: "Dart",
    icon: "🎯",
    color: "from-primary-600/20 to-primary-400/10",
    border: "border-primary-400/20",
    text: "text-primary-200",
  },
  {
    name: "React",
    icon: "⚛️",
    color: "from-cyan-500/20 to-primary-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-300",
  },
  {
    name: "Node.js",
    icon: "🟢",
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-300",
  },
  {
    name: "PHP",
    icon: "🐘",
    color: "from-indigo-500/20 to-purple-500/10",
    border: "border-indigo-400/20",
    text: "text-indigo-300",
  },
  {
    name: "Laravel",
    icon: "🔴",
    color: "from-red-500/20 to-orange-500/10",
    border: "border-red-500/20",
    text: "text-red-300",
  },
  {
    name: "MongoDB",
    icon: "🍃",
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
    text: "text-green-300",
  },
  {
    name: "Git",
    icon: "⎇",
    color: "from-orange-500/20 to-red-500/10",
    border: "border-orange-500/20",
    text: "text-orange-300",
  },
  {
    name: "MySQL",
    icon: "🗄️",
    color: "from-primary-400/20 to-cyan-400/10",
    border: "border-primary-400/20",
    text: "text-primary-200",
  },
  {
    name: "Firebase",
    icon: "🔥",
    color: "from-yellow-500/20 to-orange-500/10",
    border: "border-yellow-500/20",
    text: "text-yellow-300",
  },
  {
    name: "Docker",
    icon: "🐳",
    color: "from-sky-500/20 to-primary-500/10",
    border: "border-sky-400/20",
    text: "text-sky-300",
  },
  {
    name: "REST API",
    icon: "🔗",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-400/20",
    text: "text-violet-300",
  },
];

export const experiences: Experience[] = [
  {
    title: "Fullstack Developer",
    company: "PT. TechNova Indonesia",
    date: "Jun 2024 – Present",
    type: "Full-Time",
    typeClass: "badge-green",
    description:
      "Led development of a multi-platform SaaS application serving 10,000+ users. Architected RESTful APIs with Laravel and built a cross-platform mobile app using Flutter. Reduced app load time by 40% through strategic caching and code optimization.",
    achievements: [
      "Built scalable REST API endpoints with Laravel 11",
      "Developed Flutter app for iOS & Android (Play Store launch)",
      "Implemented CI/CD pipeline reducing deployment time by 60%",
      "Collaborated with cross-functional team of 8 engineers",
    ],
  },
  {
    title: "Mobile Developer",
    company: "StartupKita",
    date: "Jan 2023 – May 2024",
    type: "Full-Time",
    typeClass: "badge-primary",
    description:
      "Developed and maintained 3 production Flutter applications. Worked closely with UI/UX designers to deliver pixel-perfect interfaces and integrated payment gateways (Midtrans & Xendit).",
    achievements: [
      "Shipped 3 Flutter apps to Google Play & App Store",
      "Integrated Midtrans & Xendit payment gateways",
      "Achieved 4.7★ average app rating across all products",
      "Reduced crash rate to < 0.1% via Sentry monitoring",
    ],
  },
  {
    title: "Backend Developer Intern",
    company: "CV. Digital Nusantara",
    date: "Jul 2022 – Dec 2022",
    type: "Internship",
    typeClass: "badge-orange",
    description:
      "Contributed to backend development using PHP and Laravel. Built CRUD modules, designed database schemas in MySQL, and wrote unit tests using PHPUnit.",
    achievements: [
      "Built 15+ CRUD API endpoints in Laravel",
      "Designed normalized MySQL schemas for 3 modules",
      "Wrote PHPUnit tests achieving 80% code coverage",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Self-Employed",
    date: "2021 – 2022",
    type: "Freelance",
    typeClass: "badge-purple",
    description:
      "Delivered custom web and mobile solutions for local businesses. Projects included company profiles, e-commerce sites, and internal management tools.",
    achievements: [
      "Delivered 8+ client projects on time and budget",
      "Built e-commerce platform with React + Node.js",
      "Maintained 100% client satisfaction rate",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "GroceryGo — Smart Shopping",
    desc: "Cross-platform grocery delivery app with real-time tracking, AI-based recommendations, and seamless payment integration.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=80",
        caption: "Home Screen: Browse fresh products and categories.",
      },
      {
        url: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=1200&q=80",
        caption: "Cart Checkout: Seamless payment flow.",
      },
    ],
    tech: ["Flutter", "Dart", "Firebase", "Node.js"],
    live: "#",
    github: "#",
  },
  {
    title: "EduKita — LMS Platform",
    desc: "Full-featured Learning Management System for Indonesian schools, supporting video lectures, quizzes, and progress tracking.",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80",
    tech: ["React", "Laravel", "MySQL", "AWS"],
    live: "#",
    github: "#",
  },
  {
    title: "FinTrack — Budget Manager",
    desc: "Personal finance tracker with beautiful charts, smart categorization, and multi-currency support built with Flutter.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tech: ["Flutter", "MongoDB", "Node.js", "Chart.js"],
    live: "#",
    github: "#",
  },
  {
    title: "NexStore — E-Commerce API",
    desc: "Headless e-commerce REST API with inventory management, order processing, and Midtrans payment gateway.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tech: ["Laravel", "MySQL", "Redis", "Docker"],
    live: "#",
    github: "#",
  },
  {
    title: "ChatWave — Real-Time Chat",
    desc: "End-to-end encrypted messaging app with group chats, file sharing, and voice message support.",
    image:
      "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&q=80",
    tech: ["React", "Socket.io", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "AgriSmart — Farm Monitor",
    desc: "IoT-powered agriculture monitoring dashboard with real-time sensor data, alerts, and predictive analytics.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
    tech: ["React", "Node.js", "MQTT", "MongoDB"],
    live: "#",
    github: "#",
  },
];
