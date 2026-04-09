"use client";

import { useEffect } from "react";
import Link from "next/link";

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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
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
          <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all group hover:-translate-y-1 duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📜</span>
              </div>
              <div>
                <h3 className="font-syne font-semibold text-white group-hover:text-primary-400 transition-colors">
                  AWS Certified Developer
                </h3>
                <p className="text-slate-400 text-sm mt-1">Amazon Web Services</p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="font-mono text-xs text-slate-500">Issued: Jan 2023</span>
                  <Link href="#" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
                    Show Credential <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-all group hover:-translate-y-1 duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h3 className="font-syne font-semibold text-white group-hover:text-primary-400 transition-colors">
                  Google Cloud Engineer
                </h3>
                <p className="text-slate-400 text-sm mt-1">Google Cloud</p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="font-mono text-xs text-slate-500">Issued: Mar 2022</span>
                  <Link href="#" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
                    Show Credential <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
