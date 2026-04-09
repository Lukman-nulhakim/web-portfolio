"use client";

import { useEffect, useState } from "react";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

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

    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <span className="section-tag">{"//"} Get In Touch</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            Let&apos;s <span className="grad-text">Connect</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I&apos;m always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="reveal-left space-y-6">
            <div className="glass-card rounded-2xl p-7 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-wide">Email</p>
                  <a href="mailto:rhomaedi@email.com" className="text-slate-200 text-sm hover:text-primary-400 transition-colors">
                    rhomaedi@email.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600/15 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-wide">Location</p>
                  <p className="text-slate-200 text-sm">Indonesia 🇮🇩</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7">
              <p className="text-slate-400 text-sm font-mono mb-4">{"//"} Find me on</p>
              <div className="flex gap-3">
                {["1", "2", "3"].map((idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="group w-11 h-11 rounded-xl bg-slate-800/60 border border-white/8 flex items-center justify-center hover:border-primary-500/40 hover:bg-primary-600/10 transition-all"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.8" className="group-hover:stroke-primary-400 transition-colors">
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <form className="glass-card rounded-2xl p-8 space-y-5" onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-2 block">{"//"} name</label>
                  <input type="text" className="input-field" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-2 block">{"//"} email</label>
                  <input type="email" className="input-field" placeholder="john@example.com" required />
                </div>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono mb-2 block">{"//"} subject</label>
                <input type="text" className="input-field" placeholder="Project inquiry..." required />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono mb-2 block">{"//"} message</label>
                <textarea className="input-field resize-none" rows={5} placeholder="Tell me about your project..." required></textarea>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary relative z-10 w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 text-sm transition-all"
                style={sent ? { background: "linear-gradient(135deg, #059669, #047857)", boxShadow: "0 0 20px rgba(5,150,105,0.4)" } : {}}
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Sending...
                  </>
                ) : sent ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Message Sent!
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
