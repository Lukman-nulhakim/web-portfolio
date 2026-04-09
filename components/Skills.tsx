"use client";

import { useEffect } from "react";
import { skills } from "@/data";

export default function Skills() {
  const allSkills = [...skills, ...skills];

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
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14 text-center reveal">
        <span className="section-tag">{"//"} Tech Arsenal</span>
        <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
          Skills & <span className="grad-text">Technologies</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto">
          The tools and languages I wield to bring ideas to life across mobile, web, and backend.
        </p>
      </div>

      <div className="marquee-wrapper mb-5">
        <div className="marquee-track" id="marquee1">
          {allSkills.map((s, i) => (
            <div
              key={`${s.name}-${i}`}
              className="flex items-center gap-3 glass rounded-xl px-6 py-3 mx-3 whitespace-nowrap border border-white/5 hover:border-primary-500/30 transition-all cursor-default"
            >
              <span className="text-xl">{s.icon}</span>
              <span className="font-syne font-semibold text-slate-200 text-sm">{s.name}</span>
            </div>
          ))}
          {/* Duplicate again for seamless loop */}
          {allSkills.map((s, i) => (
            <div
              key={`dup-${s.name}-${i}`}
              className="flex items-center gap-3 glass rounded-xl px-6 py-3 mx-3 whitespace-nowrap border border-white/5 hover:border-primary-500/30 transition-all cursor-default"
            >
              <span className="text-xl">{s.icon}</span>
              <span className="font-syne font-semibold text-slate-200 text-sm">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4" id="skills-grid">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className="reveal glass-card rounded-2xl p-5 flex flex-col items-center gap-3 cursor-default"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="font-syne font-semibold text-slate-200 text-sm">{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
