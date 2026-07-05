"use client";

import { useEffect } from "react";
import { skills } from "@/data";

export default function Skills() {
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
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center reveal">
        <span className="section-tag">{"//"} Tech Arsenal</span>
        <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
          Skills & <span className="grad-text">Technologies</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto">
          The tools and languages I wield to bring ideas to life across web
          and backend development.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          id="skills-grid"
        >
          {skills.map((s, i) => (
            <div
              key={s.name}
              className={`reveal glass-card rounded-2xl p-5 flex flex-col items-center gap-3 cursor-default hover:bg-white/5 transition-colors ${s.border} group`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className={`text-4xl ${s.text} transition-transform duration-300 group-hover:scale-110 drop-shadow-md`}>
                {s.icon}
              </div>
              <p className="font-syne font-semibold text-slate-200 text-sm">
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
