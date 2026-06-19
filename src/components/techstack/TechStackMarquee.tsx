"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import {
  Code2, Globe, FileCode, Braces, Paintbrush, Layout, Palette,
  Sparkles, PenTool, Smartphone, Layers, Monitor,
  Server, Database, Flame,
  GitBranch, Terminal, Box
} from "lucide-react";

const techStack = [
  { name: "React.js", icon: Braces, color: "#61DAFB" },
  { name: "Next.js", icon: Globe, color: "#ffffff" },
  { name: "TypeScript", icon: FileCode, color: "#3178C6" },
  { name: "JavaScript", icon: Code2, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: Paintbrush, color: "#06B6D4" },
  { name: "HTML5", icon: Layout, color: "#E34F26" },
  { name: "CSS3", icon: Palette, color: "#1572B6" },
  { name: "Framer Motion", icon: Sparkles, color: "#FF0055" },
  { name: "GSAP", icon: Sparkles, color: "#88CE02" },
  { name: "Figma", icon: PenTool, color: "#F24E1E" },
  { name: "Responsive", icon: Smartphone, color: "#7C5CFC" },
  { name: "Glassmorphism", icon: Layers, color: "#8B6FFF" },
  { name: "Apple UI", icon: Monitor, color: "#A2AAAD" },
  { name: "Node.js", icon: Server, color: "#339933" },
  { name: "MongoDB", icon: Database, color: "#47A248" },
  { name: "Firebase", icon: Flame, color: "#FFCA28" },
  { name: "Git", icon: GitBranch, color: "#F05032" },
  { name: "VS Code", icon: Terminal, color: "#007ACC" },
  { name: "Vercel", icon: Globe, color: "#ffffff" },
  { name: "Postman", icon: Box, color: "#FF6C37" },
];

export default function TechStackMarquee() {
  const { ref, isInView } = useInView(0.1);

  const doubled = [...techStack, ...techStack];

  return (
    <section className="relative py-24 overflow-hidden">
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 tracking-tight">
            Tools I <span className="gradient-text">work with</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Row 1 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee">
          {doubled.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex-shrink-0 mx-2"
            >
              <div className="glass-card px-5 py-3 flex items-center gap-3 hover:border-[var(--accent)]/20 transition-all duration-300 group cursor-default">
                <tech.icon
                  size={18}
                  style={{ color: tech.color }}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Marquee Row 2 (reversed) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative mt-4"
      >
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "35s" }}>
          {[...doubled].reverse().map((tech, i) => (
            <div
              key={`rev-${tech.name}-${i}`}
              className="flex-shrink-0 mx-2"
            >
              <div className="glass-card px-5 py-3 flex items-center gap-3 hover:border-[var(--accent)]/20 transition-all duration-300 group cursor-default">
                <tech.icon
                  size={18}
                  style={{ color: tech.color }}
                  className="group-hover:scale-110 transition-transform"
                />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
