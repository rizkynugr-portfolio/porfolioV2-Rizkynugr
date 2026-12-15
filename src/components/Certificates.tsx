import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AwardOrCertificate {
  id: string;
  issuer: string;
  title: string;
  period: string;
  badge?: string;
  summary: string;
  description: React.ReactNode;
  tags: string[];
  highlights: React.ReactNode[];
  certificateImage?: { src: string; alt: string; caption: string };
  credentialUrl?: string;
}

const items: AwardOrCertificate[] = [
  {
    id: "01",
    issuer: "OLIVIA IX · National Vocational Olympiad",
    title: "3rd Place Nationally (Bronze Medalist)",
    period: "Jul 2024",
    badge: "National Award",
    summary:
      "Awarded Bronze Medal in Digital & Creative Technology by Forum Pendidikan Tinggi Vokasi Indonesia (FPTVI) & Universitas Hasanuddin.",
    description: (
      <>
        Competed against university vocational teams across Indonesia at the <strong>9th Olimpiade Vokasi Indonesia (OLIVIA IX 2024)</strong> in Makassar, winning 3rd Place in the <strong>Digital and Creative Technology</strong> category (Certificate No. 27801/UN4.1/KP.06.08/2024).
      </>
    ),
    tags: ["National Bronze Medal", "Digital & Creative Tech", "FPTVI", "Universitas Hasanuddin"],
    highlights: [
      <>
        Built and pitched an applied digital technology solution with a 4-member Universitas Sebelas Maret vocational research team.
      </>,
      <>
        Evaluated across technical execution, live defense before national judges, and practical deployment feasibility in Makassar (July 19, 2024).
      </>,
    ],
    certificateImage: {
      src: "/img/sertif.webp",
      alt: "Official OLIVIA IX 2024 Bronze Medal Certificate awarded to Rizky Nugraha Putra",
      caption: "Official Certificate No. 27801/UN4.1/KP.06.08/2024 · FPTVI & Fakultas Vokasi Universitas Hasanuddin",
    },
  },
  {
    id: "02",
    issuer: "Meta (Coursera)",
    title: "Front-End Developer Specialization",
    period: "2025",
    summary:
      "Component architecture, React hooks and state management, responsive CSS layouts, and web accessibility testing.",
    description: (
      <>
        Completed Meta's front-end engineering curriculum covering semantic HTML, modern CSS, JavaScript ES6+, and <strong>React single-page application architecture</strong>.
      </>
    ),
    tags: ["React", "JavaScript", "Accessibility", "Frontend"],
    highlights: [
      <>Built interactive React applications using hooks, controlled forms, and modular state patterns.</>,
      <>Audited interfaces for semantic markup, keyboard navigation, and mobile viewport responsiveness.</>,
    ],
    credentialUrl: "https://coursera.org/share/4eb3b138e0a325b78ff57153663ec506",
  },
  {
    id: "03",
    issuer: "Meta (Coursera)",
    title: "Full-Stack & UI/UX Foundations",
    period: "2023",
    summary:
      "End-to-end web architecture, user flow wireframing, clickable Figma prototypes, and usability validation.",
    description: (
      <>
        Hands-on coursework pairing <strong>full-stack web application structure</strong> with user research, wireframing, and interactive Figma prototyping prior to implementation.
      </>
    ),
    tags: ["Full-Stack", "UI/UX", "Figma", "Usability Testing"],
    highlights: [
      <>Mapped user task flows and built high-fidelity clickable prototypes in Figma before writing frontend code.</>,
      <>Ran structured usability checks to spot navigation and form-input friction early.</>,
    ],
    credentialUrl: "https://coursera.org/share/4eb3b138e0a325b78ff57153663ec506",
  },
];

export default function Certificates() {
  // Keep #1 (OLIVIA IX National Award) expanded by default so it stands out immediately
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="awards" className="w-full bg-white px-6 md:px-12 lg:px-24 py-24 md:py-32">
      <span id="certificates" className="block" style={{ marginTop: -80, paddingTop: 80 }} />
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/45 mb-4">
              Recognition & Credentials
            </p>
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tight text-black leading-[1.06]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Awards & <br className="hidden md:block" /> Certifications.
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-left text-black/60 max-w-sm">
            National vocational competition podium finish and verified engineering coursework.
          </p>
        </div>

        {/* List */}
        <div className="flex flex-col border-t border-black/10">
          {items.map((item, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={item.id}
                className="group border-b border-black/10 flex flex-col"
              >
                <button
                  type="button"
                  id={`cert-btn-${item.id}`}
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  aria-expanded={isExpanded}
                  aria-controls={`cert-panel-${item.id}`}
                  className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-7 md:py-9 text-left cursor-pointer transition-colors hover:bg-black/[0.015]"
                >
                  <div className="flex items-start gap-5 md:gap-10 w-full md:w-auto max-w-2xl">
                    <span className="text-sm font-medium text-black/35 w-7 pt-1.5 shrink-0">
                      {item.id}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black">
                          {item.issuer}
                        </h3>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
                            {item.badge}
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full bg-black/[0.05] text-xs font-semibold text-black/65">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-black/60 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pl-12 md:pl-0 shrink-0">
                    <span className="text-sm sm:text-base md:text-lg font-semibold text-black">
                      {item.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      aria-hidden="true"
                      className="flex w-8 h-8 rounded-full border border-black/20 items-center justify-center text-lg shrink-0"
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`cert-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`cert-btn-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-12 md:pl-[4.25rem] pr-2 md:pr-0">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          <div className={item.certificateImage ? "lg:col-span-7" : "lg:col-span-12"}>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-2">
                              Overview
                            </p>
                            <p className="text-base leading-relaxed text-black/75 mb-6">
                              {item.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 text-xs font-medium border border-black/10 rounded-full text-black/70"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <ul className="space-y-3 mb-7">
                              {item.highlights.map((hl, i) => (
                                <li key={i} className="flex items-start gap-3 text-black/75">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" />
                                  <span className="text-[15px] leading-relaxed">{hl}</span>
                                </li>
                              ))}
                            </ul>

                            {item.credentialUrl && (
                              <a
                                href={item.credentialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors"
                              >
                                Verify Coursera Credential
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </a>
                            )}
                          </div>

                          {item.certificateImage && (
                            <figure className="lg:col-span-5 flex flex-col gap-2.5">
                              <div className="rounded-2xl overflow-hidden border border-black/10 shadow-md bg-black/[0.02]">
                                <img
                                  src={item.certificateImage.src}
                                  alt={item.certificateImage.alt}
                                  className="w-full h-auto object-contain"
                                  loading="lazy"
                                  decoding="async"
                                />
                              </div>
                              <figcaption className="text-xs text-black/55 leading-snug">
                                {item.certificateImage.caption}
                              </figcaption>
                            </figure>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
