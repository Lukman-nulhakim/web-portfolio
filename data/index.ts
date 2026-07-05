import { Skill, Experience, Project } from "@/types";
import React from 'react';
import {
  SiPhp, SiJavascript, SiHtml5, SiCss, SiLaravel, SiCodeigniter,
  SiReact, SiVuedotjs, SiNodedotjs, SiJquery, SiMysql, SiPostgresql,
  SiFirebase, SiMongodb, SiSupabase, SiDocker, SiPodman, SiGit
} from 'react-icons/si';
import { FaAws, FaDatabase, FaLink, FaWordpress } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

export const skills: Skill[] = [
  {
    name: "PHP",
    icon: React.createElement(SiPhp),
    color: "from-indigo-500/20 to-purple-500/10",
    border: "border-indigo-400/20",
    text: "text-indigo-300",
  },
  {
    name: "JavaScript",
    icon: React.createElement(SiJavascript),
    color: "from-yellow-400/20 to-amber-400/10",
    border: "border-yellow-400/20",
    text: "text-yellow-300",
  },
  {
    name: "HTML5",
    icon: React.createElement(SiHtml5),
    color: "from-orange-500/20 to-red-500/10",
    border: "border-orange-500/20",
    text: "text-orange-300",
  },
  {
    name: "CSS",
    icon: React.createElement(SiCss),
    color: "from-blue-500/20 to-sky-500/10",
    border: "border-blue-500/20",
    text: "text-blue-300",
  },
  {
    name: "Laravel",
    icon: React.createElement(SiLaravel),
    color: "from-red-500/20 to-rose-500/10",
    border: "border-red-500/20",
    text: "text-red-300",
  },
  {
    name: "CodeIgniter",
    icon: React.createElement(SiCodeigniter),
    color: "from-orange-500/20 to-red-500/10",
    border: "border-orange-500/20",
    text: "text-orange-300",
  },
  {
    name: "React JS",
    icon: React.createElement(SiReact),
    color: "from-cyan-400/20 to-sky-400/10",
    border: "border-cyan-400/20",
    text: "text-cyan-300",
  },
  {
    name: "Vue JS",
    icon: React.createElement(SiVuedotjs),
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-300",
  },
  {
    name: "Node JS",
    icon: React.createElement(SiNodedotjs),
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
    text: "text-green-300",
  },
  {
    name: "jQuery",
    icon: React.createElement(SiJquery),
    color: "from-blue-500/20 to-sky-500/10",
    border: "border-blue-500/20",
    text: "text-blue-300",
  },
  {
    name: "MySQL",
    icon: React.createElement(SiMysql),
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
    text: "text-blue-300",
  },
  {
    name: "SQL Server",
    icon: React.createElement(FaDatabase),
    color: "from-red-500/20 to-rose-500/10",
    border: "border-red-500/20",
    text: "text-red-300",
  },
  {
    name: "PostgreSQL",
    icon: React.createElement(SiPostgresql),
    color: "from-blue-400/20 to-indigo-400/10",
    border: "border-blue-400/20",
    text: "text-blue-300",
  },
  {
    name: "Firebase",
    icon: React.createElement(SiFirebase),
    color: "from-yellow-500/20 to-orange-500/10",
    border: "border-yellow-500/20",
    text: "text-yellow-300",
  },
  {
    name: "MongoDB",
    icon: React.createElement(SiMongodb),
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
    text: "text-green-300",
  },
  {
    name: "Supabase",
    icon: React.createElement(SiSupabase),
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-300",
  },
  {
    name: "AWS (EC2)",
    icon: React.createElement(FaAws),
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
    text: "text-orange-300",
  },
  {
    name: "Docker",
    icon: React.createElement(SiDocker),
    color: "from-sky-500/20 to-blue-500/10",
    border: "border-sky-500/20",
    text: "text-sky-300",
  },
  {
    name: "Podman",
    icon: React.createElement(SiPodman),
    color: "from-purple-500/20 to-violet-500/10",
    border: "border-purple-500/20",
    text: "text-purple-300",
  },
  {
    name: "WordPress",
    icon: React.createElement(FaWordpress),
    color: "from-sky-500/20 to-blue-500/10",
    border: "border-sky-500/20",
    text: "text-sky-300",
  },
  {
    name: "Git",
    icon: React.createElement(SiGit),
    color: "from-orange-500/20 to-red-500/10",
    border: "border-orange-500/20",
    text: "text-orange-300",
  },
  {
    name: "RestApi",
    icon: React.createElement(FaLink),
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
    text: "text-violet-300",
  },
  {
    name: "VS Code",
    icon: React.createElement(VscVscode),
    color: "from-blue-500/20 to-sky-500/10",
    border: "border-blue-500/20",
    text: "text-blue-300",
  },
];

export const experiences: Experience[] = [
  {
    title: "Full Stack Developer",
    company: "PT Teltics Media",
    date: "May 2022 – Present",
    type: "Full-Time",
    typeClass: "badge-green",
    description:
      "Engineering the Database Learning System (DLS), a web platform that streamlines daily operations and prospecting workflows for insurance agents and marketers, and maintaining a Laravel-based AI Booking Assistant on AWS.",
    achievements: [
      "Engineered the DLS, a comprehensive platform optimizing daily operations and prospecting workflows for insurance agents and marketers",
      "Developed the Prospect & Activity Management module, enabling agents to log daily activities and manage prospective customer pipelines",
      "Built and maintained core modules including automated reporting, an interactive e-learning system, and a new agent recruitment portal",
      "Integrated the platform with the enterprise core system to automate marketer employment status sync and referral data processing",
      "Diagnosed and resolved critical post-migration issues for a Laravel-based AI Booking Assistant after its transition to AWS EC2",
      "Debugged complex WhatsApp API integrations within Podman containers and reconfigured environment credentials to restore stability",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "PT Kreasi Layanan Medis",
    date: "Mar 2022 – May 2022",
    type: "Full-Time",
    typeClass: "badge-green",
    description:
      "Contributed to Klinis ID, an integrated healthcare platform designed to simplify medical access for users through a digital ecosystem.",
    achievements: [
      "Contributed to the development of Klinis ID, an integrated healthcare platform simplifying medical access through a digital ecosystem",
      "Integrated a Digital Pharmacy (E-Pharmacy) feature for online prescription purchasing and redemption linked with direct delivery",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "PT Edrus Strategi Digital",
    date: "Aug 2020 – Mar 2022",
    type: "Full-Time",
    typeClass: "badge-green",
    description:
      "Contributed to Importir.com, a cross-border B2B platform empowering local entrepreneurs to source and import products globally.",
    achievements: [
      "Contributed to the development of Importir.com, a robust cross-border B2B platform for sourcing and importing products globally",
      "Implemented a Real-Time Tracking module, enabling users to continuously monitor shipment status and movement until delivery",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    company: "Independent / Multiple Clients",
    date: "2020 – Present",
    type: "Freelance",
    typeClass: "badge-purple",
    description:
      "Delivered web platforms for independent clients across company profile websites, financial tracking systems, and course management platforms.",
    achievements: [
      "PT Angkasindo Dunia (niagara.id): Developed and launched a multi-language company profile website for a water treatment enterprise, implementing SEO via Rank Math and multi-language support via Polylang",
      "Barbershop Financial System: Engineered a web-based financial tracking and reporting application, streamlining daily transaction logging and automated report generation",
      "Kelastambahan.id: Built and deployed an interactive online course management platform focused on responsive UI and reliable core functionality",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Database Learning System (DLS)",
    desc: "A comprehensive web platform that optimizes the daily operations and prospecting workflows of insurance agents and marketers. Includes a Prospect & Activity Management module, automated reporting, an interactive e-learning system, a new agent recruitment portal, and integration with the enterprise core system for employment status sync.",
    image: "/projects/DLS.jpeg",
    tech: ["PHP", "Laravel", "JavaScript", "SQL Server", "RestApi"],
    category: "Enterprise",
  },
  {
    title: "AI Booking Assistant",
    desc: "An AI-powered booking system deployed on AWS EC2 with WhatsApp API integration. Involved diagnosing post-migration codebase issues, debugging WhatsApp API integrations inside Podman containers, and reconfiguring environment credentials to restore system stability.",
    image: "/projects/ai_booking.png",
    tech: ["Laravel", "PHP", "AWS (EC2)", "Podman", "RestApi"],
    category: "Enterprise",
  },
  {
    title: "Klinis ID — Healthcare Platform",
    desc: "An integrated healthcare ecosystem that simplifies medical access for users. Contributed to the Digital Pharmacy (E-Pharmacy) feature for online prescription medication purchasing and redemption, linked directly with a delivery system.",
    image: "/projects/klinis.png",
    tech: ["PHP", "Laravel", "JavaScript", "MySQL"],
    category: "Enterprise",
  },
  {
    title: "Importir.com — Cross-border B2B Platform",
    desc: "A cross-border B2B platform empowering local entrepreneurs to source and import products globally. Implemented a Real-Time Tracking module that lets users continuously monitor shipment status and movement until delivery.",
    image: "/projects/importir.png",
    live: "https://importir.com",
    tech: ["PHP", "Laravel", "MySQL", "Vue JS", "React JS"],
    category: "Enterprise",
  },
  {
    title: "Niagara.id — Company Profile Website",
    desc: "A multi-language company profile website for a water treatment enterprise. Implemented an SEO architecture using Rank Math and multi-language functionality via Polylang to expand the company's digital reach.",
    image: "/projects/niagara.png",
    live: "https://niagara.id",
    tech: ["PHP", "WordPress", "JavaScript", "MySQL"],
    category: "Freelance",
  },
  {
    title: "Barbershop Financial System",
    desc: "A web-based application tailored for financial tracking and reporting in a barbershop business. Streamlined daily transaction logging and automated financial report generation, giving the owner accurate operational insights.",
    image: "/projects/bagasbarber.jpeg",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript"],
    category: "Freelance",
  },
  {
    title: "Kelastambahan.id — Course Management Platform",
    desc: "An interactive online platform dedicated to course management. Focused on delivering a seamless user experience, responsive UI design, and reliable core functionality.",
    image: "/projects/kelas-tambahan.jpeg",
    tech: ["PHP", "Laravel", "React JS", "MySQL", "Firebase"],
    category: "Freelance",
  },
];
