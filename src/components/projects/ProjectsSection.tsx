"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ExternalLink, GitFork, ArrowUpRight, Layers, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Portfolio OS",
    description:
      "A futuristic operating system-themed portfolio built with Next.js 15, Three.js, and Framer Motion. Features glassmorphism, 3D elements, and cinematic animations.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind CSS"],
    gradient: "from-violet-600 via-purple-500 to-indigo-600",
    status: "Live",
    icon: Layers,
  },
  {
    title: "AI Dashboard",
    description:
      "An intelligent analytics dashboard with real-time data visualization, dark mode, and smooth micro-interactions. Built for performance and scalability.",
    tags: ["React.js", "TypeScript", "Chart.js", "Tailwind CSS"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    status: "In Progress",
    icon: Sparkles,
  },
  {
    title: "E-Commerce Platform",
    description:
      "A modern, responsive e-commerce platform with cart management, dynamic filtering, and seamless checkout flow. Focus on UX and performance.",
    tags: ["Next.js", "MongoDB", "Stripe", "Tailwind CSS"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    status: "Coming Soon",
    icon: Layers,
  },
];

export default function ProjectsSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--accent)] rounded-full opacity-[0.02] blur-[150px] pointer-events-none" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Featured Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
            Selected <span className="gradient-text">projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            A showcase of my best work, blending design and engineering
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
              className="glass-card group overflow-hidden flex flex-col"
            >
              {/* Project Preview */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <project.icon size={48} className="text-white/30" />
                </div>
                {/* Shimmer effect */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full backdrop-blur-md ${
                    project.status === "Live"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : project.status === "In Progress"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-lg bg-[var(--muted)] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View on GitHub"
                    >
                      <GitFork size={14} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 rounded-lg bg-[var(--muted)] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View live"
                    >
                      <ExternalLink size={14} />
                    </motion.button>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-lg bg-[var(--muted)] text-muted-foreground border border-[var(--border)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/naveenyalam"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-card text-sm font-medium text-foreground hover:border-[var(--accent)]/30 transition-colors"
          >
            View All Projects
            <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
