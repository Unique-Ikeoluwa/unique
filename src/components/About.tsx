"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Layers, BookOpen } from "lucide-react";

const stats = [
  { value: "4+", label: "Years Experience", icon: Code2 },
  { value: "30+", label: "Projects Delivered", icon: Layers },
  { value: "∞", label: "Always Learning", icon: BookOpen },
];

const techStack = [
  "React", "Next.js", "Node.js",
  "PostgreSQL", "Solidity", "Cairo", "Rust",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-slate-50/60 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            ABOUT
          </span>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            The Developer
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            {/* Decorative background */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-violet-500/10 to-pink-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-slate-200/50 dark:ring-slate-700/50">
              <Image
                src="/about.jpeg"
                alt="Unique Ikeoluwa"
                width={500}
                height={600}
                className="h-full w-full object-cover object-center"
                priority
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
              {/* Name tag overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2">
                  <p className="text-sm font-semibold text-white">Unique Ikeoluwa</p>
                  <p className="text-xs text-white/80">Software & Blockchain Developer</p>
                </div>
              </div>
            </div>

            {/* Floating stats cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -right-4 top-8 rounded-xl bg-white dark:bg-slate-800 px-4 py-3 shadow-xl ring-1 ring-slate-200/60 dark:ring-slate-700/60"
            >
              <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">4+</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Years Exp.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="absolute -left-4 bottom-24 rounded-xl bg-white dark:bg-slate-800 px-4 py-3 shadow-xl ring-1 ring-slate-200/60 dark:ring-slate-700/60"
            >
              <p className="text-2xl font-extrabold text-violet-600 dark:text-violet-400">30+</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Projects</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 p-4 text-center"
                >
                  <Icon size={18} className="mx-auto mb-1.5 text-indigo-500" />
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>

            {/* Bio paragraphs */}
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I&apos;m a passionate{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Software and Blockchain Developer
                </span>{" "}
                dedicated to building modern, responsive, and user-friendly web applications
                with robust backend systems using{" "}
                <span className="font-medium text-indigo-600 dark:text-indigo-400">
                  React, Next.js, Node.js
                </span>{" "}
                and{" "}
                <span className="font-medium text-indigo-600 dark:text-indigo-400">
                  PostgreSQL
                </span>.
              </p>
              <p>
                I enjoy transforming ideas into functional digital products whether it&apos;s
                creating great user interfaces, integrating APIs, engineering scalable
                blockchain-integrated dApps, or developing smart contracts that solve
                real-world problems.
              </p>
              <p>
                I am constantly learning and exploring new technologies to improve my skills,
                contributing to open-source projects and staying up to date with industry trends.
              </p>
              <p>
                My goal is to build innovative solutions that combine great user experiences
                with reliable and scalable technology. I believe the best products are those that
                not only work well but also make a{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  positive impact
                </span>{" "}
                on the people who use them.
              </p>
            </div>

            {/* Tech stack badges */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Core Technologies
              </p>
              <div className="flex flex-wrap gap-2 w-2/3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition-all hover:-translate-y-0.5"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full border border-slate-300 dark:border-slate-600 px-6 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
