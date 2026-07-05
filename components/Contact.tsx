"use client";

import { useEffect, useState } from "react";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _honey: "", // Anti-spam honeypot
  });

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

    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam protection: Jika field ini terisi oleh bot, hentikan pengiriman
    if (formData._honey) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/lukmannulhakim1402@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            _subject: `New Portfolio Message: ${formData.subject}`,
            _template: "box", // Format email masuk terlihat lebih rapi
          }),
        },
      );

      if (res.ok) {
        setSent(true);
        // Reset form setelah sukses
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          _honey: "",
        });
        setTimeout(() => setSent(false), 3000);
      } else {
        console.error("Gagal mengirim email:", await res.text());
        alert("Gagal mengirim pesan. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Terjadi error sistem:", error);
      alert("Terjadi kesalahan teknis. Silakan coba lagi nanti.");
    } finally {
      setSubmitting(false);
    }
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
            Have a project in mind or want to collaborate? I&apos;m always open
            to discussing new opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="reveal-left space-y-6">
            <div className="glass-card rounded-2xl p-7 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-600/15 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.8"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-wide">
                    Email
                  </p>
                  <a
                    href="mailto:lukmannulhakim1402@gmail.com"
                    className="text-slate-200 text-sm hover:text-primary-400 transition-colors"
                  >
                    lukmannulhakim1402@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-600/15 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.8"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.4 2 2 0 0 1 3.12 1.23h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-wide">
                    Phone / WhatsApp
                  </p>
                  <a
                    href="https://wa.me/6288212472190"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 text-sm hover:text-primary-400 transition-colors"
                  >
                    +62 882-1247-2190
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.8"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-wide">
                    Location
                  </p>
                  <p className="text-slate-200 text-sm">Tangerang, Indonesia 🇮🇩</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7">
              <p className="text-slate-400 text-sm font-mono mb-4">
                {"//"} Find me on
              </p>
              <div className="flex gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/Lukman-nulhakim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-11 h-11 rounded-xl bg-slate-800/60 border border-white/8 flex items-center justify-center hover:border-primary-500/40 hover:bg-primary-600/10 transition-all"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:stroke-primary-400 transition-colors"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/lukman-nulhakim-89740a1b5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-11 h-11 rounded-xl bg-slate-800/60 border border-white/8 flex items-center justify-center hover:border-primary-500/40 hover:bg-primary-600/10 transition-all"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:stroke-primary-400 transition-colors"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                {/* Instagram */}
                {/* <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-11 h-11 rounded-xl bg-slate-800/60 border border-white/8 flex items-center justify-center hover:border-primary-500/40 hover:bg-primary-600/10 transition-all"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:stroke-primary-400 transition-colors"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a> */}
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <form
              className="glass-card rounded-2xl p-8 space-y-5"
              onSubmit={handleFormSubmit}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-2 block">
                    {"//"} name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="input-field"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-2 block">
                    {"//"} email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="input-field"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono mb-2 block">
                  {"//"} subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="input-field"
                  placeholder="Project inquiry..."
                  required
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono mb-2 block">
                  {"//"} message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="input-field resize-none"
                  rows={5}
                  placeholder="Tell me about your project..."
                  required
                  minLength={10}
                ></textarea>
              </div>

              {/* Honeypot Spam Protection (Ga akan terlihat oleh User tapi bot akan tertipu untuk mengisinya) */}
              <input
                type="text"
                name="_honey"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                value={formData._honey}
                onChange={(e) =>
                  setFormData({ ...formData, _honey: e.target.value })
                }
              />

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary relative z-10 w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 text-sm transition-all"
                style={
                  sent
                    ? {
                        background: "linear-gradient(135deg, #059669, #047857)",
                        boxShadow: "0 0 20px rgba(5,150,105,0.4)",
                      }
                    : {}
                }
              >
                {submitting ? (
                  <>
                    <svg
                      className="animate-spin"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Sending...
                  </>
                ) : sent ? (
                  <>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Message Sent!
                  </>
                ) : (
                  <>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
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
