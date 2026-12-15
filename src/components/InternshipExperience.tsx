import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioStack } from "./ui/PortfolioStack";

const experiences = [
  {
    id: "01",
    company: "PT. PLN (Persero) UP3 Ponorogo",
    role: "Full-Stack Developer Intern",
    period: "Sep 2025 – Dec 2025",
    summary:
      "Built an offline-first PWA and MySQL backend supporting up to 100 concurrent users and cutting monthly PDF reporting time by over 70%.",
    description: (
      <>
        Engineered the <strong>Distribution Asset Maintenance & Transformer Defect Reporting System</strong> using React, Node.js, Express, and MySQL to replace paper inspection sheets across Ponorogo substations.
      </>
    ),
    tags: ["React PWA", "Node.js", "Express", "MySQL", "Service Workers"],
    tasks: [
      <>
        Implemented <strong>offline-first sync</strong> with Service Workers and IndexedDB so field crews can record maintenance data in zero-signal areas and sync automatically upon reconnection.
      </>,
      <>
        Optimized relational MySQL queries with composite indexes and server-side pagination, scaling dashboard performance for <strong>up to 100 concurrent users</strong>.
      </>,
      <>
        Automated monthly PDF evaluation reports and ran a 3-day UAT with <strong>5 field technicians and 2 supervisors</strong> (47/47 Postman API tests passed).
      </>,
    ],
    images: [
      { title: "System Dashboard", image: "/img/dashboardPLN.webp", alt: "PLN UP3 Ponorogo fault monitoring dashboard", objectFit: "cover" as const },
      { title: "Login & Reports", image: "/img/Project.webp", alt: "PLN web portal mockup on laptops", objectFit: "cover" as const },
      { title: "On-Site UAT", image: "/img/documentation.webp", alt: "Stakeholder review session at PLN UP3 Ponorogo", objectFit: "cover" as const },
    ],
  },
  {
    id: "02",
    company: "PT. Glace Kreasi Digital",
    role: "Frontend Developer Intern",
    period: "Jan 2026 – Feb 2026",
    summary:
      "Designed and built the Aquafarm Kit V2 web dashboard for live pond water telemetry, out-of-range alerts, and automated feeder schedules.",
    description: (
      <>
        Led frontend engineering on <strong>Aquafarm Kit V2</strong> in Madiun, translating Figma prototypes into a responsive React and Tailwind CSS monitoring platform for aquaculture operators.
      </>
    ),
    tags: ["React", "Tailwind CSS", "Chart.js", "REST API", "Figma"],
    tasks: [
      <>
        Integrated REST API sensor streams via Axios and built rolling <strong>Chart.js water quality visualizations</strong> for pond temperature and turbidity.
      </>,
      <>
        Built <strong>early-warning alert modules and multi-slot feeding schedules</strong> to notify farm managers when pond parameters drift out of range.
      </>,
      <>
        Ran functional UAT scenarios across mobile and desktop layouts ahead of staging handover.
      </>,
    ],
    images: [
      { title: "Mobile UI", image: "/img/aquaUI.webp", alt: "Aquafarm Kit V2 mobile interface", objectFit: "cover" as const },
      { title: "Pond Controls", image: "/img/analytics2.webp", alt: "Aquafarm pond metrics and feeder schedules", objectFit: "cover" as const },
      { title: "Live Staging", image: "/img/Analytics.webp", alt: "Aquafarm Pro web dashboard running live data", objectFit: "cover" as const },
    ],
  },
];

const education = [
  {
    id: "ED",
    company: "Universitas Sebelas Maret (UNS)",
    role: "Associate Degree (D3) in Informatics Engineering",
    period: "Aug 2023 – Jul 2026 · Graduated",
    summary:
      "Graduated with a 3.61 / 4.00 GPA (115 credits); led the 2024 Student Election Committee and completed a 160-panel Borobudur VR Capstone.",
    description: (
      <>
        Completed <strong>115 credits</strong> with a <strong>3.61 / 4.00 GPA</strong> in Surakarta, focusing on full-stack web engineering, data structures, relational database design, and interactive 3D graphics.
      </>
    ),
    tags: ["3.61 / 4.00 GPA", "Software Engineering", "Database Systems", "Campus Leadership"],
    tasks: [
      <>
        <strong>D3 Capstone Project:</strong> Reconstructed 160 hidden Karmavibhanga stone relief panels at Borobudur Temple in Blender and Unity VR.
      </>,
      <>
        <strong>Campus Leadership:</strong> Served as Head of Organizing Committee for <strong>PEMIRA HIMA PSDKU UNS 2024</strong> (Sep – Nov 2024) and Staff of Advocacy & Student Welfare at HIMA PSDKU UNS (Jan – Dec 2024).
      </>,
      <>
        <strong>National Competition:</strong> Won 3rd Place (Bronze Medal) at the 9th Indonesian Vocational Olympiad (<strong>OLIVIA IX 2024</strong>) in Digital & Creative Technology.
      </>,
    ],
    images: [
      { title: "Borobudur VR", image: "/img/relief2.webp", alt: "Borobudur VR Capstone environment", objectFit: "cover" as const },
      { title: "OLIVIA IX Medal", image: "/img/sertif.webp", alt: "OLIVIA IX 2024 Bronze Medal Certificate", objectFit: "cover" as const },
      { title: "UNS Surakarta", image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gerbang_Depan_UNS_Universitas_Sebelas_Maret_Surakarta_03.jpg", alt: "Universitas Sebelas Maret campus gate", objectFit: "cover" as const },
    ],
  },
];

export default function InternshipExperience() {
  const [expandedExp, setExpandedExp] = useState<number | null>(0);
  const [expandedEdu, setExpandedEdu] = useState<number | null>(0);

  return (
    <section id="experience" className="w-full bg-white px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-black/5">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/45 mb-4">
              Career & Education
            </p>
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tight text-black leading-[1.06]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Experience & <br className="hidden md:block" /> Education.
            </h2>
          </div>
          <p className="text-base md:text-[17px] text-left text-black/60 max-w-sm">
            Industry internships in East Java and my D3 Informatics Engineering degree at UNS.
          </p>
        </div>

        {/* Work Experience Sub-label */}
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40 mb-3">
          Industry Internships
        </p>

        {/* Experience List */}
        <div className="flex flex-col border-t border-black/10 mb-16">
          {experiences.map((exp, index) => {
            const isExpanded = expandedExp === index;

            return (
              <div
                key={exp.id}
                className="group border-b border-black/10 flex flex-col"
              >
                <button
                  type="button"
                  id={`exp-btn-${exp.id}`}
                  onClick={() => setExpandedExp(isExpanded ? null : index)}
                  aria-expanded={isExpanded}
                  aria-controls={`exp-panel-${exp.id}`}
                  className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-7 md:py-9 text-left cursor-pointer transition-colors hover:bg-black/[0.015]"
                >
                  <div className="flex items-start gap-5 md:gap-10 w-full md:w-auto max-w-2xl">
                    <span className="text-sm font-medium text-black/35 w-7 pt-1.5 shrink-0">
                      {exp.id}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black">
                          {exp.company}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-black/[0.05] text-xs font-semibold text-black/65">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-black/60 leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pl-12 md:pl-0 shrink-0">
                    <span className="text-sm sm:text-base md:text-lg font-medium text-black/85">
                      {exp.role}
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
                      id={`exp-panel-${exp.id}`}
                      role="region"
                      aria-labelledby={`exp-btn-${exp.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-12 md:pl-[4.25rem] pr-2 md:pr-0">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                          <div className="md:col-span-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-2">
                              Scope
                            </p>
                            <p className="text-base leading-relaxed text-black/75">
                              {exp.description}
                            </p>
                          </div>

                          <div className="md:col-span-4">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-2.5">
                              Stack Used
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 text-xs font-medium border border-black/10 rounded-full text-black/70"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-t border-black/6 pt-8">
                          <div className="md:col-span-7">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-4">
                              Key Contributions
                            </p>
                            <ul className="space-y-3.5">
                              {exp.tasks.map((task, i) => (
                                <li key={i} className="flex items-start gap-3.5 text-black/75">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" />
                                  <span className="leading-relaxed text-[15px] md:text-base">
                                    {task}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="md:col-span-5 h-[260px] md:h-[320px] flex items-center justify-center relative">
                            <div className="w-full h-full">
                              <PortfolioStack items={exp.images} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Education Sub-label */}
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40 mb-3">
          Formal Education
        </p>

        {/* Education List */}
        <div className="flex flex-col border-t border-black/10">
          {education.map((edu, index) => {
            const isExpanded = expandedEdu === index;

            return (
              <div
                key={edu.id}
                className="group border-b border-black/10 flex flex-col"
              >
                <button
                  type="button"
                  id={`edu-btn-${edu.id}`}
                  onClick={() => setExpandedEdu(isExpanded ? null : index)}
                  aria-expanded={isExpanded}
                  aria-controls={`edu-panel-${edu.id}`}
                  className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-7 md:py-9 text-left cursor-pointer transition-colors hover:bg-black/[0.015]"
                >
                  <div className="flex items-start gap-5 md:gap-10 w-full md:w-auto max-w-2xl">
                    <span className="text-sm font-medium text-black/35 w-7 pt-1.5 shrink-0">
                      {edu.id}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black">
                          {edu.company}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-black/60 leading-relaxed">
                        {edu.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pl-12 md:pl-0 shrink-0">
                    <span className="text-sm sm:text-base md:text-lg font-medium text-black/85">
                      {edu.role}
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
                      id={`edu-panel-${edu.id}`}
                      role="region"
                      aria-labelledby={`edu-btn-${edu.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-12 md:pl-[4.25rem] pr-2 md:pr-0">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                          <div className="md:col-span-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-2">
                              Degree Summary
                            </p>
                            <p className="text-base leading-relaxed text-black/75">
                              {edu.description}
                            </p>
                          </div>

                          <div className="md:col-span-4">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-2.5">
                              Focus Areas
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {edu.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 text-xs font-medium border border-black/10 rounded-full text-black/70"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-t border-black/6 pt-8">
                          <div className="md:col-span-7">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-4">
                              Academic & Leadership Milestones
                            </p>
                            <ul className="space-y-3.5">
                              {edu.tasks.map((task, i) => (
                                <li key={i} className="flex items-start gap-3.5 text-black/75">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" />
                                  <span className="leading-relaxed text-[15px] md:text-base">
                                    {task}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="md:col-span-5 h-[260px] md:h-[320px] flex items-center justify-center relative">
                            <div className="w-full h-full">
                              <PortfolioStack items={edu.images} />
                            </div>
                          </div>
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
