"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Calendar, MapPin, ExternalLink } from "lucide-react";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Self-Employed / Freelance",
    location: "Remote",
    period: "2024 — Present",
    description:
      "Building high-performance web applications using React.js, Next.js, and TypeScript. Focused on creating pixel-perfect, responsive UIs with smooth animations and modern design patterns.",
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    current: true,
  },
  {
    role: "Web Development Learner",
    company: "Self-Directed Learning",
    location: "Online",
    period: "2023 — 2024",
    description:
      "Mastered modern frontend technologies through intensive self-study and project-based learning. Built multiple projects to develop strong fundamentals in web development.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "MongoDB"],
    current: false,
  },
];

export default function ExperienceSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Experience
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
            My <span className="gradient-text">journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border)] md:-translate-x-1/2" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.7 }}
              className={`relative pl-8 md:pl-0 pb-16 last:pb-0 ${
                i % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full border-2 md:-translate-x-1/2 ${
                  exp.current
                    ? "border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
                    : "border-muted-foreground bg-background"
                }`}
              />

              <div className="glass-card p-6 sm:p-8">
                {/* Period badge */}
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={13} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-medium">
                    {exp.period}
                  </span>
                  {exp.current && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      CURRENT
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {exp.role}
                </h3>

                <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <ExternalLink size={12} />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {exp.location}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-lg bg-[var(--muted)] text-muted-foreground border border-[var(--border)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
