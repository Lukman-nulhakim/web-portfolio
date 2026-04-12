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
    title: "Fullstack Web Developer",
    company: "PT Teltics Media",
    date: "Jun 2025 – Present",
    type: "Full-time",
    typeClass: "badge-primary",
    description:
      "Developed and optimized various web applications including ISP customer portals, agriculture drone platforms, sentiment analysis backends, and warehouse management systems.",
    achievements: [
      "Implemented Singpass integration for Singapore ISP (Whizcomms) customer verification and onboarding",
      "Optimized MongoDB database for Biota Spraying, reducing load time from >10 minutes to <10 seconds",
      "Designed backend layer and APIs for Sosmed Sentimen Analytics to fetch and process raw scraping data",
      "Built core business logic for Soka Accounting Inventory (WMS), covering dynamic unit conversion and stock movement",
    ],
  },
  {
    title: "AI Engineer",
    company: "Badan Riset dan Inovasi Nasional RI (BRIN RI)",
    date: "Sep 2024 – Jan 2025",
    type: "Internship",
    typeClass: "badge-accent",
    description:
      "Developed a sentiment analysis system for the tourism sector to analyze reviews from destinations like Borobudur Temple and Komodo Island.",
    achievements: [
      "Collected review datasets via Python web scraping",
      "Analyzed data using the IndoBERT model, achieving 99.76% accuracy",
      "Integrated the analysis results into the Explorenesia website development",
    ],
  },
  {
    title: "Mobile Developer (Flutter)",
    company: "Rumah Sakit Graha Sehat",
    date: "Jun 2024 – Sep 2024",
    type: "Freelance",
    typeClass: "badge-secondary",
    description:
      "Developed a mobile attendance application for hospital staff, focusing on location-based tracking and automated request submissions.",
    achievements: [
      "Implemented geofencing-based attendance integrated with staff schedules",
      "Built features for leave/sick permit submissions and shift swapping",
      "Developed an anti-fraud system to detect anomalies in permit submissions (e.g., fake sick notes)",
    ],
  },
  {
    title: "Mobile Developer (Flutter)",
    company: "JTI Innovation Center",
    date: "Feb 2024 – Jun 2024",
    type: "Internship",
    typeClass: "badge-accent",
    description:
      "Transformed the CDC-Online alumni application from a static platform into a fully dynamic, API-driven mobile app for Jember State Polytechnic.",
    achievements: [
      "Developed an alumni networking and tracer study tool",
      "Enabled graduates to connect and update their post-graduation employment or study status",
      "Successfully published the application to the Google Play Store",
    ],
  },
  {
    title: "Mobile (Flutter) & Fullstack Web Developer",
    company: "PT Barouk Raya Technology",
    date: "Jun 2023 – May 2024",
    type: "Contract",
    typeClass: "badge-secondary",
    description:
      "Developed end-to-end Web and Mobile platforms for Loan Origination Systems (LOS) and Human Capital Management Systems (HCMS).",
    achievements: [
      "Developed Web LOS to process, manage, and automate end-to-end credit workflows",
      "Built Web HCMS for centralized human resource management, payroll, and attendance",
      "Created Mobile LOS for field agents to facilitate real-time data entry and document collection",
      "Developed Mobile HCMS (ESS) enabling employees to submit permits, view payslips, and perform mobile attendance",
    ],
  },
  {
    title: "Web Developer",
    company: "CV Anugerah Alam Abadi",
    date: "Sep 2019 – Feb 2020",
    type: "Internship",
    typeClass: "badge-accent",
    description:
      "Developed a web-based production tracking application to monitor work output and efficiency in real-time.",
    achievements: [
      "Built a system covering the entire production line (wood intake, rotary, press, repair, plywood, packing)",
      "Designed the system to reliably support 24-hour operations for both day and night shifts",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Attendance App — Face Recognition (2D-LDA & KNN)",
    desc: "Aplikasi absensi cerdas berbasis mobile yang dilengkapi dengan teknologi Machine Learning untuk sistem pengenalan wajah (Face Recognition). Menggunakan kombinasi algoritma Two-Dimensional Linear Discriminant Analysis (2D-LDA) untuk ekstraksi fitur dan K-Nearest Neighbor (KNN) untuk klasifikasi wajah dengan tingkat akurasi yang tinggi.",
    image: "/projects/attendance_apps.png",
    tech: ["Flutter", "Flutter Bloc", "MySQL", "Rest API", "Laravel"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/Attendace-Online-Polije.git",
    category: "Mobile",
  },
  {
    title: "Web Go-Thrift - Secondhand Marketplace",
    desc: "Platform marketplace pakaian bekas (thrift) terintegrasi. Menyediakan antarmuka website untuk landing page dan dashboard penjual, serta aplikasi mobile bagi pembeli untuk mencari produk, melakukan transaksi pembayaran, hingga melacak pengiriman barang (J&T, JNE, dll).",
    image: "/projects/web_thrift.jpeg",
    images: [
      {
        url: "/projects/web_thrift.jpeg",
        caption: "Web Interface: User-friendly design for easy navigation.",
      },
      {
        url: "/projects/mobile_thrif.jpeg",
        caption:
          "Mobile Phone Interface: User-friendly design for easy navigation.",
      },
    ],
    tech: ["Laravel", "Rest API", "MySQL", "Firebase"],
    live: "#",
    github: "#",
    category: "Website",
  },
  {
    title: "Go-Thrift - Secondhand Marketplace",
    desc: "Platform marketplace pakaian bekas (thrift) terintegrasi. Menyediakan antarmuka website untuk landing page dan dashboard penjual, serta aplikasi mobile bagi pembeli untuk mencari produk, melakukan transaksi pembayaran, hingga melacak pengiriman barang (J&T, JNE, dll).",
    image: "/projects/mobile_thrif.jpeg",
    images: [
      {
        url: "/projects/mobile_thrif.jpeg",
        caption:
          "Mobile Phone Interface: User-friendly design for easy navigation.",
      },
      {
        url: "/projects/web_thrift.jpeg",
        caption: "Web Interface: User-friendly design for easy navigation.",
      },
    ],
    tech: ["Flutter", "Rest API", "MySQL", "Getx", "Firebase"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/thrifthingApp.git",
    category: "Mobile",
  },
  {
    title: "E-Learning Quiz Adaptif - Mobile",
    desc: "Platform E-Learning terpadu untuk sekolah tingkat SD, SMP, dan SMK. Dilengkapi fitur pengumpulan tugas dan kuis adaptif, di mana tingkat kesulitan soal akan meningkat secara otomatis jika siswa berhasil menjawab lebih dari 4 dari 7 pertanyaan dengan benar.",
    image: "/projects/e-learning-quiz.png",
    images: [
      {
        url: "/projects/e-learning-quiz.png",
        caption:
          "Mobile Interface: User-friendly design for easy navigation and interactive learning experience.",
      },
      {
        url: "/projects/elearning_adptif/admin_role/dashboard.png",
        caption:
          "role admin dashboard: manage users, view analytics, and oversee the platform.",
      },
      {
        url: "/projects/elearning_adptif/admin_role/master_data.png",
        caption:
          "role admin master data management: manage subjects, classes, and question banks.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/materi.png",
        caption: "role guru materi: create and manage learning materials.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/materi_detail.png",
        caption:
          "role guru materi detail: view and edit individual learning materials.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/tugas.png",
        caption: "role guru tugas: create and manage learning tasks.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/quiz.png",
        caption: "role guru quiz: create and manage interactive quizzes.",
      },
    ],
    tech: ["Flutter", "Laravel", "Rest API", "MySQL", "Flutter Bloc"],
    live: "#",
    github: "https://github.com/Itzfebry/elearning-ui.git",
    category: "Mobile",
  },
  {
    title: "E-Learning Quiz Adaptif - Website",
    desc: "Platform E-Learning terpadu untuk sekolah tingkat SD, SMP, dan SMK. Dilengkapi fitur pengumpulan tugas dan kuis adaptif, di mana tingkat kesulitan soal akan meningkat secara otomatis jika siswa berhasil menjawab lebih dari 4 dari 7 pertanyaan dengan benar.",
    image: "/projects/elearning_adptif/admin_role/dashboard.png",
    images: [
      {
        url: "/projects/elearning_adptif/admin_role/dashboard.png",
        caption:
          "role admin dashboard: manage users, view analytics, and oversee the platform.",
      },
      {
        url: "/projects/elearning_adptif/admin_role/master_data.png",
        caption:
          "role admin master data management: manage subjects, classes, and question banks.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/materi.png",
        caption: "role guru materi: create and manage learning materials.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/materi_detail.png",
        caption:
          "role guru materi detail: view and edit individual learning materials.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/tugas.png",
        caption: "role guru tugas: create and manage learning tasks.",
      },
      {
        url: "/projects/elearning_adptif/guru_role/quiz.png",
        caption: "role guru quiz: create and manage interactive quizzes.",
      },
      {
        url: "/projects/e-learning-quiz.png",
        caption:
          "Mobile Interface: User-friendly design for easy navigation and interactive learning experience.",
      },
    ],
    tech: ["Laravel", "Rest API", "MySQL"],
    live: "#",
    github: "#",
    category: "Website",
  },
  {
    title: "Go Rent — Rental Mobil dan Motor",
    desc: "Aplikasi penyewaan mobil dan motor berbasis mobile yang memudahkan pengguna untuk mencari, memesan, dan mengelola jadwal sewa kendaraan dengan antarmuka yang ramah pengguna.",
    image: "/projects/go-rent.jpeg",
    tech: ["Flutter", "MySQL", "Rest API", "Getx"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/Go-Rent.git",
    category: "Mobile",
  },
  {
    title: "SI DEMUNG — Pengaduan Desa DEMUNG",
    desc: "Aplikasi mobile berbasis Android yang memfasilitasi masyarakat Desa Demung untuk melakukan pelaporan dan pengaduan layanan masyarakat secara online dengan mudah, cepat, dan transparan.",
    image: "/projects/si_demung.jpeg",
    tech: ["Java", "Android Studio", "Fetch API", "MySQL"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/Mobile-Sidemung.git",
    category: "Mobile",
  },
  {
    title: "Personality Test — Psychological Assessment",
    desc: "Aplikasi berbasis Android yang dirancang untuk penilaian psikologis, menampilkan kuesioner interaktif dan analisis sifat kepribadian secara mendetail seperti Introvert, Extrovert, dan Ambivert.",
    image: "/projects/personality_test.png",
    tech: ["Java", "Android Studio", "Fetch API", "MySQL"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/Personality-Test-App.git",
    category: "Mobile",
  },
  {
    title: "ARRAHMAH RENT — Solution for Your Transportation Needs",
    desc: "platform jasa rental mobil yang beroperasi di wilayah Surabaya dan sekitarnya. Dalam proyek ini, saya membangun beberapa fitur utama yang berkaitan dengan sistem invoice dan billing.",
    image: "/projects/arrahman_rent.png",
    tech: ["Flutter", "MySQL", "Laravel", "Rest API", "Getx"],
    live: "#",
    github: "https://github.com/Rhomaedy1201/Arrahman-Rent-Mobile.git",
    category: "Mobile",
  },
  {
    title: "TOKO ATK — Inventory Management System",
    desc: "Sistem manajemen inventaris untuk toko alat tulis, dengan fitur pencatatan stok, laporan penjualan, dan integrasi dengan sistem pembayaran.",
    image: "/projects/toko_atk.png",
    tech: ["Java", "MySQL", "Netbeans", "Desktop App"],
    live: "#",
    github: "#",
    category: "Desktop",
  },
];
