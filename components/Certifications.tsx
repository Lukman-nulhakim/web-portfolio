"use client";

import { useEffect } from "react";
import Link from "next/link";
import React from 'react';
import {
  SiPhp, SiNeo4J, SiMysql, SiJavascript
} from 'react-icons/si';

const certifications = [
  {
    icon: React.createElement(SiNeo4J),
    title: "Neo4j Fundamentals",
    issuer: "Neo4j",
    issued: "Jul 2026",
    href: "https://graphacademy.neo4j.com/c/243e0734-f513-4b22-a864-e0b13dceff9c",
  },
  {
    icon: "🤖",
    title: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM",
    issued: "Sep 2025",
    href: "https://www.credly.com/badges/cb327d99-826f-4cd1-9449-2d6ed7d12288",
  },
  {
    icon: React.createElement(SiMysql),
    title: "MySQL from Beginner to Advanced",
    issuer: "Online Course",
    issued: "Jan 2023",
    href: "/certificates/mysql.jpg",
  },
  {
    icon: React.createElement(SiJavascript),
    title: "JavaScript Programming from Beginner to Advanced",
    issuer: "Online Course",
    issued: "Jul 2022",
    href: "/certificates/javascript.jpg",
  },
  {
    icon: "💻",
    title: "Bootcamp Full Stack Developer",
    issuer: "Bootcamp",
    issued: "Sep 2020",
    href: "/certificates/bootcamp-fullstack.jpg",
  },
];

export default function Certifications() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="section-tag">{"//"} Achievements</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            Licenses & <span className="grad-text">Certifications</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 reveal">
          {certifications.map((cert) => (
            <Link
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all group hover:-translate-y-1 duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">{cert.icon}</span>
                </div>
                <div>
                  <h3 className="font-syne font-semibold text-white group-hover:text-primary-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">{cert.issuer}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className="font-mono text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded">
                      Issued: {cert.issued}
                    </span>
                    <span className="text-xs text-primary-400 group-hover:text-primary-300 flex items-center gap-1">
                      Show Credential
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
