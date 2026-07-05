"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data";
import { Project } from "@/types";
import Link from "next/link";
import Image from "next/image";

const techColors: Record<string, string> = {
  PHP: "badge-purple",
  Laravel: "badge-orange",
  JavaScript: "badge-primary",
  "React JS": "badge-primary",
  "Vue JS": "badge-green",
  "Node.js": "badge-green",
  MongoDB: "badge-green",
  Git: "badge-orange",
  Firebase: "badge-orange",
  MySQL: "badge-primary",
  "SQL Server": "badge-primary",
  AWS: "badge-orange",
  Podman: "badge-purple",
  WordPress: "badge-purple",
  "Rank Math": "badge-green",
  Polylang: "badge-green",
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState<"All" | "Enterprise" | "Freelance">(
    "All",
  );

  const filteredProjects = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );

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
  }, [filter]);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="section-tag">{"//"} Featured Work</span>
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mt-4">
            Recent <span className="grad-text">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A curated selection of enterprise and freelance projects that
            showcase my range across full-stack web platforms.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {["All", "Enterprise", "Freelance"].map((f) => (
            <button
              key={f}
              onClick={() =>
                setFilter(f as "All" | "Enterprise" | "Freelance")
              }
              className={`px-6 py-2 rounded-full font-syne text-sm font-semibold transition-all ${
                filter === f
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="projects-grid"
        >
          {filteredProjects.map((p, i) => (
            <div
              key={p.title}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {p.image ? (
                <div
                  className="card-img h-48 relative overflow-hidden cursor-pointer group"
                  onClick={() => {
                    setSelectedProject(p);
                    setCurrentImageIndex(0);
                  }}
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={600}
                    height={400}
                    priority={i < 3}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm z-10">
                    <span className="text-white font-semibold flex flex-col items-center gap-2">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        <line x1="11" y1="8" x2="11" y2="14"></line>
                        <line x1="8" y1="11" x2="14" y2="11"></line>
                      </svg>
                      View Preview
                    </span>
                  </div>
                </div>
              ) : (
                <div className="card-img h-48 relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-primary-600/15 via-slate-900 to-slate-950">
                  <div className="absolute inset-0 opacity-[0.06]" style={{
                    backgroundImage: "linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}></div>
                  <span className="text-primary-400 text-5xl relative z-10 drop-shadow-lg">
                    {p.icon ?? "💼"}
                  </span>
                </div>
              )}
              <div className="p-6">
                <h3 className="font-syne font-bold text-white text-lg mb-2">
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className={`badge ${techColors[t] || "badge-primary"}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(p.live && p.live !== "#") || (p.github && p.github !== "#") ? (
                  <div className="flex gap-3">
                    {p.live && p.live !== "#" && (
                      <Link
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary relative z-10 flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2.5 rounded-lg"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Live Site
                      </Link>
                    )}
                    {p.github && p.github !== "#" && (
                      <Link
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary relative z-10 flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-lg"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                        Source
                      </Link>
                    )}
                  </div>
                ) : (
                  <p className="font-mono text-xs text-slate-500">
                    {"//"} Internal / proprietary project
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-800 shrink-0">
              <h3 className="text-xl font-syne font-bold text-white tracking-wide">
                {selectedProject.title}
              </h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 transition-colors focus:outline-none"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="relative flex-1 bg-slate-950 flex flex-col items-center justify-center p-4 min-h-[400px]">
              {selectedProject.images && selectedProject.images.length > 0 ? (
                <>
                  <div className="w-full max-w-4xl relative aspect-video rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src={selectedProject.images[currentImageIndex].url}
                      alt={`${selectedProject.title} - Slide ${currentImageIndex + 1}`}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Image Navigation */}
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-white transition-all shadow-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex((prev) =>
                            prev === 0
                              ? selectedProject.images!.length - 1
                              : prev - 1,
                          );
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                      </button>
                      <button
                        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-white transition-all shadow-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex((prev) =>
                            prev === selectedProject.images!.length - 1
                              ? 0
                              : prev + 1,
                          );
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      </button>
                    </>
                  )}

                  {/* Caption & Indicators */}
                  <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-4">
                    {selectedProject.images[currentImageIndex].caption && (
                      <div className="px-6 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                        <p className="text-slate-200 text-sm font-medium">
                          {selectedProject.images[currentImageIndex].caption}
                        </p>
                      </div>
                    )}

                    {selectedProject.images.length > 1 && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/5">
                        {selectedProject.images.map((_, idx) => (
                          <div
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`h-2 rounded-full cursor-pointer transition-all ${
                              currentImageIndex === idx
                                ? "w-6 bg-primary-500"
                                : "w-2 bg-white/30 hover:bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : selectedProject.image ? (
                <div className="w-full max-w-4xl relative aspect-video rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-contain"
                  />
                  <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-4">
                    <div className="px-6 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                      <p className="text-slate-200 text-sm font-medium text-center">
                        No additional preview images available. Showing main
                        image.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
