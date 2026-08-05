"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Briefcase, Sparkles } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const roles = [
  "Frontend Developer",
  "UI/UX Enthusiast",
  "React Specialist",
  "Creative Engineer",
  "Web Craftsman",
];

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      setText(currentRole.substring(0, text.length + 1));
      if (text.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000);
        return;
      }
    } else {
      setText(currentRole.substring(0, text.length - 1));
      if (text.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
    }
  }, [text, isDeleting, roleIndex]);

  useEffect(() => {
    const speed = isDeleting ? 40 : 80;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting]);

  return (
    <span className="gradient-text font-semibold">
      {text}
      <span className="typing-cursor text-[var(--accent)]">|</span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Aurora blobs */}
      <div className="aurora-bg">
        <div
          className="aurora-blob"
          style={{
            width: 600,
            height: 600,
            top: "-10%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(124,92,252,0.4), transparent 70%)",
            animationDelay: "0s",
          }}
        />
        <div
          className="aurora-blob"
          style={{
            width: 500,
            height: 500,
            top: "20%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(6,182,212,0.3), transparent 70%)",
            animationDelay: "-5s",
          }}
        />
        <div
          className="aurora-blob"
          style={{
            width: 400,
            height: 400,
            bottom: "5%",
            left: "30%",
            background: "radial-gradient(circle, rgba(236,72,153,0.25), transparent 70%)",
            animationDelay: "-10s",
          }}
        />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* 3D Scene */}
      <Scene3D />

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card px-5 py-2 flex items-center gap-2 text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-muted-foreground">Available for opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
          >
            <span className="text-foreground">Y. Naveen</span>
            <br />
            <span className="gradient-text">Kumar</span>
          </motion.h1>

          {/* Typing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl h-10"
          >
            <TypingEffect />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="max-w-2xl text-muted-foreground text-base sm:text-lg leading-relaxed"
          >
            Crafting immersive, high-performance, and visually stunning digital
            experiences with modern web technologies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 mt-2"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 px-7 py-3 rounded-2xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-mid)] text-white font-medium text-sm shadow-lg hover:shadow-2xl transition-shadow"
            >
              <Briefcase size={16} />
              View Work
              <Sparkles size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-7 py-3 rounded-2xl glass-card font-medium text-sm text-foreground hover:border-[var(--accent)]/30 transition-colors"
            >
              <Mail size={16} />
              Contact Me
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-7 py-3 rounded-2xl glass-card font-medium text-sm text-foreground hover:border-[var(--accent)]/30 transition-colors"
            >
              <Download size={16} />
              Resume
            </motion.a>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-8 glass-card p-6 sm:p-8 max-w-md w-full animate-float"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg ring-2 ring-[var(--accent)]/30">
                <Image
                  src="/profile.jpg"
                  alt="Y. Naveen Kumar"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-foreground">Y. Naveen Kumar</h3>
                <p className="text-sm text-muted-foreground">Frontend Developer</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Projects", value: "10+" },
                { label: "Tech Stack", value: "15+" },
                { label: "Experience", value: "1+ yr" },
              ].map((stat) => (
                <div key={stat.label} className="p-3 rounded-xl bg-[var(--muted)]">
                  <p className="text-lg font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
