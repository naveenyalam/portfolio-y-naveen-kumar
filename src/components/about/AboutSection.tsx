"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Code2, Palette, Zap, Heart } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    desc: "Writing maintainable, scalable code",
  },
  {
    icon: Palette,
    title: "Design Systems",
    desc: "Pixel-perfect implementation",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Optimized for speed and UX",
  },
  {
    icon: Heart,
    title: "Passion",
    desc: "Love for crafting experiences",
  },
];

export default function AboutSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div ref={ref} className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
            Passionate about <span className="gradient-text">building the future</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card p-8 sm:p-10">
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                Frontend Developer passionate about crafting immersive, high-performance,
                and visually stunning digital experiences. Skilled in modern web
                technologies with a strong focus on responsive design, smooth animations,
                scalable architecture, and intuitive user interfaces.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mt-4">
                Passionate about building futuristic applications that combine aesthetics
                with functionality. I believe great software should feel as good as it
                looks — every interaction should be intentional, every animation
                purposeful.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 text-xs font-medium rounded-full bg-[var(--muted)] text-muted-foreground border border-[var(--border)]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                className="glass-card p-6 text-center group"
              >
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-[var(--gradient-start)]/10 to-[var(--gradient-mid)]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon
                    size={22}
                    className="text-[var(--accent)]"
                  />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
