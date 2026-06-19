"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import {
  Code2, Palette, Server, Wrench,
  Globe, Layers, Smartphone, Paintbrush,
  Database, Flame, GitBranch, Terminal,
  Layout, FileCode, Braces, Hash,
  PenTool, Sparkles, Monitor, Box,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-violet-500 to-purple-600",
    skills: [
      { name: "React.js", icon: Braces },
      { name: "Next.js", icon: Globe },
      { name: "TypeScript", icon: FileCode },
      { name: "JavaScript", icon: Hash },
      { name: "Tailwind CSS", icon: Paintbrush },
      { name: "HTML5", icon: Layout },
      { name: "CSS3", icon: Palette },
    ],
  },
  {
    title: "UI/UX",
    icon: Palette,
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "Framer Motion", icon: Sparkles },
      { name: "GSAP", icon: Sparkles },
      { name: "Figma", icon: PenTool },
      { name: "Responsive Design", icon: Smartphone },
      { name: "Glassmorphism", icon: Layers },
      { name: "Apple-style UI", icon: Monitor },
    ],
  },
  {
    title: "Backend Basics",
    icon: Server,
    color: "from-emerald-500 to-green-600",
    skills: [
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Globe },
      { name: "MongoDB", icon: Database },
      { name: "Firebase", icon: Flame },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-orange-500 to-amber-600",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "VS Code", icon: Terminal },
      { name: "Vercel", icon: Globe },
      { name: "Postman", icon: Box },
    ],
  },
];

export default function SkillsSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)] rounded-full opacity-[0.03] blur-[120px] pointer-events-none" />

      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Skills & Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
            My <span className="gradient-text">tech arsenal</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + catIdx * 0.15, duration: 0.7 }}
              className="glass-card p-6 sm:p-8 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg`}>
                  <cat.icon size={18} />
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {cat.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: 0.4 + catIdx * 0.1 + skillIdx * 0.05,
                      duration: 0.4,
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-sm text-foreground hover:border-[var(--accent)]/30 hover:bg-[var(--glow)] transition-all duration-300 cursor-default"
                  >
                    <skill.icon size={14} className="text-muted-foreground" />
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
