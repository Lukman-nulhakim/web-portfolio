"use client";

import { useEffect } from "react";

export default function Education() {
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
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="section-tag">{"//"} Academic Journey</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            My <span className="grad-text">Education</span>
          </h2>
        </div>

        <div className="grid gap-6 reveal">
          {/* Politeknik Negeri Jember */}
          <div className="glass p-8 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all glow-hover relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-syne font-semibold text-white">
                    Diploma of Education, Teknologi Informasi | Informatika
                  </h3>
                  <p className="text-primary-400 font-mono text-sm mt-1">
                    Politeknik Negeri Jember
                  </p>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <div className="px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 max-w-max">
                    <span className="font-mono text-xs text-slate-300">
                      2021 – 2025
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    Grade: 3.68 / 4.0
                  </span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                <span className="text-white font-medium">Skripsi:</span> Student
                attendance application using face recognition with Two
                Dimensional - Discriminant Linear Analysis (2D-LDA) & K-Nearest
                Neighbor algorithms (KNN)
              </p>
            </div>
          </div>

          {/* SMK Negeri 1 Bondowoso */}
          <div className="glass p-8 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all glow-hover relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-syne font-semibold text-white">
                    Teknologi Informasi | Rekayasa Perangkat Lunak
                  </h3>
                  <p className="text-primary-400 font-mono text-sm mt-1">
                    SMK Negeri 1 Bondowoso
                  </p>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <div className="px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 max-w-max">
                    <span className="font-mono text-xs text-slate-300">
                      2018 – 2021
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    Grade: 87
                  </span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Focus on software engineering fundamentals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
