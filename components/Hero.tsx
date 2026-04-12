"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const roles = [
  "Software Engineer",
  "Mobile Developer",
  "Fullstack Developer",
  "Flutter Specialist",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIdx];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && charIdx < currentRole.length) {
      timeout = setTimeout(() => {
        setText((prev) => prev + currentRole[charIdx]);
        setCharIdx(charIdx + 1);
      }, 100);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
        setCharIdx(charIdx - 1);
      }, 60);
    } else if (!isDeleting && charIdx === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIdx === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }, 60);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, roleIdx]);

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
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        id="hero-about"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1" id="about">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="section-tag">{"//"} Hello, World</span>
            </div>
            <div className="reveal mt-5" style={{ transitionDelay: "0.2s" }}>
              <p className="font-mono text-slate-400 text-base mb-2">
                Hi there! I&apos;m
              </p>
              <h1 className="font-syne font-extrabold text-5xl md:text-6xl xl:text-7xl text-white leading-[1.05] tracking-tight">
                Muhammad
                <br />
                <span className="grad-text">Rhomaedi</span>
              </h1>
            </div>
            <div className="reveal mt-6" style={{ transitionDelay: "0.3s" }}>
              <div className="inline-flex items-center gap-3 glass rounded-xl px-5 py-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse"></div>
                <p className="font-mono text-primary-300 text-sm md:text-base cursor-blink">
                  {text}
                </p>
              </div>
            </div>
            <div
              className="reveal mt-7 max-w-md"
              style={{ transitionDelay: "0.4s" }}
            >
              <p className="text-slate-400 text-base leading-relaxed">
                I am a Full-Stack & Mobile Developer with over 4 years of
                experience building user-friendly websites and published iOS &
                Android applications. Let's connect and create innovative
                solutions together!.
              </p>
            </div>
            <div
              className="reveal flex flex-wrap gap-4 mt-10"
              style={{ transitionDelay: "0.5s" }}
            >
              <Link
                href="#projects"
                className="btn-primary relative z-10 inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl text-sm"
              >
                View Projects
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="#contact"
                className="btn-secondary relative z-10 inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl text-sm"
              >
                Contact Me
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.4 2 2 0 0 1 3.12 1.23h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative float-anim">
              <div
                className="hex-ring absolute inset-0 scale-125 border-primary-500/10"
                style={{
                  animationDelay: "0s",
                  borderRadius: "50%",
                  width: "100%",
                  height: "100%",
                }}
              ></div>
              <div
                className="hex-ring absolute inset-0 scale-150 border-emerald-500/8"
                style={{
                  animationDelay: "-3s",
                  borderRadius: "50%",
                  width: "100%",
                  height: "100%",
                }}
              ></div>

              <div
                className="profile-glow"
                style={{
                  borderRadius: "50%",
                  width: "340px",
                  height: "340px",
                  top: "-30px",
                  left: "-30px",
                }}
              ></div>

              <div className="absolute -top-6 -right-6 w-16 h-16 border-t-2 border-r-2 border-primary-500/40 rounded-tr-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 border-b-2 border-l-2 border-emerald-500/40 rounded-bl-2xl"></div>

              <div className="absolute -right-10 top-10 glass rounded-xl px-4 py-3 z-10 hidden md:block">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-slate-300 text-xs font-mono">
                    Available for hire
                  </span>
                </div>
              </div>
              <div className="absolute -left-12 bottom-14 glass rounded-xl px-4 py-3 z-10 hidden md:block">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚡</span>
                  <div>
                    <p className="text-slate-300 text-xs font-semibold">
                      Flutter Dev
                    </p>
                    <p className="text-slate-500 text-[10px]">Mobile & Web</p>
                  </div>
                </div>
              </div>

              <div className="profile-ring w-72 h-72 md:w-80 md:h-80 relative">
                <div className="profile-img-inner w-full h-full relative z-[2]">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-transparent to-emerald-600/20"></div>
                    <div className="relative text-center">
                      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary-500/30 to-emerald-500/30 border border-white/10 flex items-center justify-center mx-auto">
                        <svg
                          width="56"
                          height="56"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="rgba(148,163,184,0.6)"
                          strokeWidth="1.5"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>
                      <p className="font-mono text-primary-400/50 text-xs mt-3">
                        {"//"} profile.jpg
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-mono text-slate-500 text-xs">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent"></div>
      </div>
    </section>
  );
}
