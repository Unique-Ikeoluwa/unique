"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Background blobs — 3 blobs with infinite subtle color transitions */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Top-center blob */}
        <motion.div
          className="absolute md:-top-40 left-1/2 h-30 w-30 md:h-130 md:w-130 -translate-x-1/2 rounded-full blur-3xl"
          animate={{
            backgroundColor: [
              "rgba(99,102,241,0.18)",
              "rgba(139,92,246,0.18)",
              "rgba(79,70,229,0.16)",
              "rgba(99,102,241,0.18)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Left blob */}
        <motion.div
          className="absolute md:-left-32 bottom-0 md:top-1/3 h-30 w-30 md:h-110 md:w-110 rounded-full blur-3xl"
          animate={{
            backgroundColor: [
              "rgba(59,130,246,0.14)",
              "rgba(99,102,241,0.16)",
              "rgba(139,92,246,0.13)",
              "rgba(59,130,246,0.14)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        {/* Bottom-right blob */}
        <motion.div
          className="absolute bottom-1/2 right-0 md:-bottom-20 md:-right-20 h-28 w-28 md:h-105 md:w-105 rounded-full blur-3xl"
          animate={{
            backgroundColor: [
              "rgba(167,102,250,0.16)",
              "rgba(236,72,153,0.12)",
              "rgba(139,92,246,0.17)",
              "rgba(167,139,250,0.16)",
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 8 }}
        />
      </div>

      <div className="max-w-3xl mt-4 sm:mt-0">
        {/* Greeting badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-b-full rounded-tr-full rotate-45 bg-indigo-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-b-full rounded-tr-full rotate-45 bg-indigo-500" />
          </span>
          She Codes. Creates. Innovates.
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 text-2xl font-extrabold tracking-wide text-slate-900 dark:text-white sm:text-4xl lg:text-5xl"
        >
          Hi, I&apos;m{" "}
          <span className="bg-linear-to-r text-4xl sm:text-7xl lg:text-8xl from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Unique <br /> Ikeoluwa
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 text-2xl font-semibold text-slate-700 dark:text-slate-300 sm:text-3xl"
        >
          Fullstack &amp; Blockchain Developer
        </motion.p>

        {/* Bio */}
        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10 mx-auto max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400"
        >
          I build responsive web applications, smart contract solutions, and digital experiences that make technology accessible and impactful.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition-all hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-slate-300 dark:border-slate-600 px-7 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-500 transition-all hover:-translate-y-0.5"
          >
            Hire Me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center justify-center gap-5"
        >
          {[
            { href: "https://github.com/Unique-Ikeoluwa", icon: GitHubIcon, label: "GitHub" },
            { href: "https://linkedin.com/in/ikeoluwa-adegbite-66b62b332", icon: LinkedInIcon, label: "LinkedIn" },
            { href: "https://x.com/ikeoluwa_unique?s=21", icon: XIcon, label: "X (Twitter)" },
            { href: "mailto:ikeoluwaadegbite@gmail.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:-translate-y-0.5"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator — fades out once user scrolls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ delay: scrolled ? 0 : 1.2, duration: 0.4 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-slate-400 pointer-events-none"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
