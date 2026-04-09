"use client";

import { useEffect, useState } from "react";
import { experiences } from "@/data";

export default function Experience() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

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
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="section-tag">{"//"} Career Path</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            Work <span className="grad-text">Experience</span>
          </h2>
        </div>

        <div className="relative pl-14" id="timeline-container">
          <div className="timeline-line"></div>
          {experiences.map((exp, i) => {
             const typeMap: Record<string, string> = {
                "Full-Time": "badge-green",
                "Internship": "badge-orange",
                "Freelance": "badge-purple",
             };
             const badgeClass = typeMap[exp.type] || "badge-primary";
             const isOpen = openItems[i];

             return (
              <div
                key={i}
                className="relative mb-10 reveal"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="timeline-dot" style={{ top: "20px" }}></div>
                <div className="glass-card rounded-2xl p-6 ml-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-syne font-bold text-white text-lg">{exp.title}</h3>
                      <p className="text-primary-400 font-mono text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`badge ${badgeClass}`}>{exp.type}</span>
                      <span className="font-mono text-slate-500 text-xs">{exp.date}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                  <button
                    className="accordion-btn flex items-center gap-2 font-mono text-xs text-primary-400 hover:text-primary-300 transition-colors"
                    onClick={() => toggleItem(i)}
                  >
                    <span className="acc-label">
                      {isOpen ? "Hide achievements" : "Show achievements"}
                    </span>
                    <svg
                      className={`acc-arrow transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className={`accordion-content mt-0 ${isOpen ? "open" : ""}`}>
                    <ul className="mt-4 space-y-2">
                      {exp.achievements.map((a, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-400 text-sm">
                          <span className="text-emerald-400 mt-0.5 flex-shrink-0">▸</span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
