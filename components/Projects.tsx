"use client";

import { useEffect } from "react";
import { projects } from "@/data";
import Link from "next/link";
import Image from "next/image";

const techColors: Record<string, string> = {
  Flutter: "badge-primary",
  Dart: "badge-primary",
  React: "badge-primary",
  "Node.js": "badge-green",
  PHP: "badge-purple",
  Laravel: "badge-orange",
  MongoDB: "badge-green",
  Git: "badge-orange",
  Firebase: "badge-orange",
  MySQL: "badge-primary",
  Redis: "badge-orange",
  Docker: "badge-primary",
  AWS: "badge-orange",
  "Chart.js": "badge-purple",
  "Socket.io": "badge-green",
  MQTT: "badge-green",
};

export default function Projects() {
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="section-tag">{"//"} Featured Work</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            Recent <span className="grad-text">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A curated selection of projects that showcase my range from mobile apps to full-stack platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="card-img h-48 relative overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="font-syne font-bold text-white text-lg mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className={`badge ${techColors[t] || "badge-primary"}`}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Link
                    href={p.live}
                    className="btn-primary relative z-10 flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2.5 rounded-lg"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Live Preview
                  </Link>
                  <Link
                    href={p.github}
                    className="btn-secondary relative z-10 flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-lg"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    Source
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
